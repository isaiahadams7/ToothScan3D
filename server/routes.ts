import type { Express, Request } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import sharp from "sharp";
import bcrypt from "bcrypt";
import passport from "passport";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertDentistrySchema, insertDentistSchema, insertPatientSchema, insertReportSchema, insertImageSchema } from "@shared/schema";
import OpenAI from "openai";
import { z } from "zod";

const upload = multer({ storage: multer.memoryStorage() });
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function registerRoutes(app: Express): Promise<Server> {
  await setupAuth(app);

  app.post("/api/auth/register", async (req, res) => {
    try {
      const schema = z.object({
        email: z.string().email(),
        password: z.string().min(6),
        firstName: z.string().optional(),
        lastName: z.string().optional(),
      });

      const validated = schema.parse(req.body);

      const existingUser = await storage.getUserByEmail(validated.email);
      if (existingUser) {
        return res.status(400).json({ message: "Email already registered" });
      }

      const hashedPassword = await bcrypt.hash(validated.password, 10);

      const user = await storage.createUser({
        email: validated.email,
        password: hashedPassword,
        firstName: validated.firstName,
        lastName: validated.lastName,
        authProvider: "local",
      });

      req.login(
        {
          claims: {
            sub: user.id,
            email: user.email,
            first_name: user.firstName,
            last_name: user.lastName,
          },
          authProvider: "local",
        },
        (err) => {
          if (err) {
            return res.status(500).json({ message: "Login failed after registration" });
          }
          res.status(201).json({ message: "Registration successful" });
        }
      );
    } catch (error) {
      console.error("Registration error:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid input" });
      }
      res.status(500).json({ message: "Registration failed" });
    }
  });

  app.post("/api/auth/login", (req, res, next) => {
    passport.authenticate("local", (err: any, user: any, info: any) => {
      if (err) {
        return res.status(500).json({ message: "Authentication error" });
      }
      if (!user) {
        return res.status(401).json({ message: info?.message || "Invalid email or password" });
      }
      req.login(user, (loginErr) => {
        if (loginErr) {
          return res.status(500).json({ message: "Login failed" });
        }
        res.json({ message: "Login successful" });
      });
    })(req, res, next);
  });

  app.post("/api/auth/logout", (req, res) => {
    req.logout((err) => {
      if (err) {
        return res.status(500).json({ message: "Logout failed" });
      }
      res.json({ message: "Logged out successfully" });
    });
  });

  app.get("/api/auth/user", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  app.post("/api/auth/set-role", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { role } = req.body;
      
      if (!["dentist", "patient"].includes(role)) {
        return res.status(400).json({ message: "Invalid role" });
      }

      const user = await storage.updateUserRole(userId, role);
      res.json(user);
    } catch (error) {
      console.error("Error setting role:", error);
      res.status(500).json({ message: "Failed to set role" });
    }
  });

  app.get("/api/dentistries", isAuthenticated, async (req, res) => {
    try {
      const dentistries = await storage.getAllDentistries();
      res.json(dentistries);
    } catch (error) {
      console.error("Error fetching dentistries:", error);
      res.status(500).json({ message: "Failed to fetch dentistries" });
    }
  });

  app.get("/api/dentistries/:id/dentists", isAuthenticated, async (req, res) => {
    try {
      const dentists = await storage.getDentistsByDentistry(req.params.id);
      res.json(dentists);
    } catch (error) {
      console.error("Error fetching dentists:", error);
      res.status(500).json({ message: "Failed to fetch dentists" });
    }
  });

  app.post("/api/patients/pair", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const schema = insertPatientSchema.pick({ dentistryId: true, dentistId: true });
      const validated = schema.parse(req.body);

      const patient = await storage.createPatient({
        userId,
        dentistryId: validated.dentistryId,
        dentistId: validated.dentistId,
        dateOfBirth: null,
      });

      res.status(201).json(patient);
    } catch (error) {
      console.error("Error pairing patient:", error);
      if (error instanceof Error && error.name === "ZodError") {
        return res.status(400).json({ message: "Invalid request data" });
      }
      res.status(500).json({ message: "Failed to pair patient" });
    }
  });

  app.post("/api/dentists/register", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const schema = insertDentistSchema.pick({ dentistryId: true, specialty: true, licenseNumber: true });
      const validated = schema.parse(req.body);

      const dentist = await storage.createDentist({
        userId,
        ...validated,
      });

      res.status(201).json(dentist);
    } catch (error) {
      console.error("Error registering dentist:", error);
      if (error instanceof Error && error.name === "ZodError") {
        return res.status(400).json({ message: "Invalid request data" });
      }
      res.status(500).json({ message: "Failed to register dentist" });
    }
  });

  app.get("/api/patients/me", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const patient = await storage.getPatientByUserId(userId);
      
      if (!patient) {
        return res.status(404).json({ message: "Patient not found" });
      }

      res.json(patient);
    } catch (error) {
      console.error("Error fetching patient:", error);
      res.status(500).json({ message: "Failed to fetch patient" });
    }
  });

  app.get("/api/dentists/me", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const dentist = await storage.getDentistByUserId(userId);
      
      if (!dentist) {
        return res.status(404).json({ message: "Dentist not found" });
      }

      res.json(dentist);
    } catch (error) {
      console.error("Error fetching dentist:", error);
      res.status(500).json({ message: "Failed to fetch dentist" });
    }
  });

  app.get("/api/dentists/:dentistId/patients", isAuthenticated, async (req, res) => {
    try {
      const patients = await storage.getPatientsByDentist(req.params.dentistId);
      res.json(patients);
    } catch (error) {
      console.error("Error fetching patients:", error);
      res.status(500).json({ message: "Failed to fetch patients" });
    }
  });

  app.get("/api/patients/:patientId/images", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);

      if (user?.role === "patient") {
        const patient = await storage.getPatientByUserId(userId);
        if (!patient || patient.id !== req.params.patientId) {
          return res.status(403).json({ message: "Access denied" });
        }
      }

      const images = await storage.getImagesByPatient(req.params.patientId);
      res.json(images);
    } catch (error) {
      console.error("Error fetching images:", error);
      res.status(500).json({ message: "Failed to fetch images" });
    }
  });

  app.post("/api/images/upload", isAuthenticated, upload.array("images", 10), async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const files = req.files as Express.Multer.File[];

      if (!files || files.length === 0) {
        return res.status(400).json({ message: "No files uploaded" });
      }

      const schema = insertImageSchema.pick({ patientId: true, imageType: true });
      const validated = schema.parse(req.body);

      const dentist = await storage.getDentistByUserId(userId);
      if (!dentist) {
        return res.status(403).json({ message: "Only dentists can upload images" });
      }

      const fs = await import("fs/promises");
      const path = await import("path");
      const uploadedImages = [];

      for (const file of files) {
        const processedBuffer = await sharp(file.buffer)
          .resize(1920, 1080, { fit: "inside", withoutEnlargement: true })
          .jpeg({ quality: 85 })
          .toBuffer();

        const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.jpg`;
        const filePath = path.join(process.cwd(), "uploads", fileName);
        
        await fs.writeFile(filePath, processedBuffer);

        const fileUrl = `/uploads/${fileName}`;

        const image = await storage.createImage({
          patientId: validated.patientId,
          dentistId: dentist.id,
          fileName,
          fileUrl,
          fileType: "image/jpeg",
          imageType: validated.imageType || "photo",
          caption: null,
        });

        uploadedImages.push(image);
      }

      res.status(201).json(uploadedImages);
    } catch (error) {
      console.error("Error uploading images:", error);
      if (error instanceof Error && error.name === "ZodError") {
        return res.status(400).json({ message: "Invalid request data" });
      }
      res.status(500).json({ message: "Failed to upload images" });
    }
  });

  app.use("/uploads", isAuthenticated, (req, res, next) => {
    const express = require("express");
    express.static("uploads")(req, res, next);
  });

  app.get("/api/patients/:patientId/reports", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);

      if (user?.role === "patient") {
        const patient = await storage.getPatientByUserId(userId);
        if (!patient || patient.id !== req.params.patientId) {
          return res.status(403).json({ message: "Access denied" });
        }
      }

      const reports = await storage.getReportsByPatient(req.params.patientId);
      res.json(reports);
    } catch (error) {
      console.error("Error fetching reports:", error);
      res.status(500).json({ message: "Failed to fetch reports" });
    }
  });

  app.get("/api/patients/:patientId/reports/latest", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);

      if (user?.role === "patient") {
        const patient = await storage.getPatientByUserId(userId);
        if (!patient || patient.id !== req.params.patientId) {
          return res.status(403).json({ message: "Access denied" });
        }
      }

      const report = await storage.getLatestReportByPatient(req.params.patientId);
      
      if (!report) {
        return res.status(404).json({ message: "No reports found" });
      }

      res.json(report);
    } catch (error) {
      console.error("Error fetching latest report:", error);
      res.status(500).json({ message: "Failed to fetch latest report" });
    }
  });

  app.post("/api/reports", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const dentist = await storage.getDentistByUserId(userId);

      if (!dentist) {
        return res.status(403).json({ message: "Only dentists can create reports" });
      }

      const validatedData = insertReportSchema.parse(req.body);

      const report = await storage.createReport({
        ...validatedData,
        dentistId: dentist.id,
      });

      res.json(report);
    } catch (error) {
      console.error("Error creating report:", error);
      res.status(500).json({ message: "Failed to create report" });
    }
  });

  app.post("/api/chat", isAuthenticated, async (req, res) => {
    try {
      if (!Array.isArray(req.body.messages)) {
        return res.status(400).json({ message: "Invalid messages format" });
      }

      const { messages, reportContext } = req.body;

      let systemMessage = "You are a helpful dental assistant that explains dental concepts to patients in simple, easy-to-understand terms.";

      if (reportContext && typeof reportContext === "object") {
        const diagnosis = reportContext.diagnosis || "Not specified";
        const findings = Array.isArray(reportContext.findings) 
          ? reportContext.findings.join(", ") 
          : "Not specified";
        const treatment = reportContext.treatment || "Not specified";

        systemMessage = `You are a helpful dental assistant that explains dental reports to patients in simple, easy-to-understand terms. 
           
           The patient's report contains:
           - Diagnosis: ${diagnosis}
           - Findings: ${findings}
           - Treatment: ${treatment}
           
           Explain dental terminology in layman's terms and help the patient understand their condition without causing alarm.`;
      }

      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: systemMessage },
          ...messages,
        ],
        temperature: 0.7,
        max_tokens: 500,
      });

      res.json({ message: completion.choices[0].message });
    } catch (error) {
      console.error("Error in chat:", error);
      if (error instanceof Error && error.message.includes("API key")) {
        return res.status(500).json({ message: "Chat service configuration error" });
      }
      res.status(500).json({ message: "Failed to process chat message" });
    }
  });

  // Admin endpoint to seed production database
  // Call this ONCE after deploying: POST /api/admin/seed with body: { adminSecret: "your-secret" }
  app.post("/api/admin/seed", async (req, res) => {
    try {
      // Simple protection - only works if you provide the correct secret
      const { adminSecret } = req.body;
      
      if (adminSecret !== process.env.ADMIN_SECRET) {
        return res.status(403).json({ message: "Unauthorized" });
      }

      // Check if already seeded
      const existingDentistries = await storage.getAllDentistries();
      if (existingDentistries.length > 0) {
        return res.json({ message: "Database already seeded", dentistries: existingDentistries.length });
      }

      // Dynamically import and run seed
      const { seed } = await import("./seed");
      await seed();

      res.json({ message: "Database seeded successfully" });
    } catch (error) {
      console.error("Seed error:", error);
      res.status(500).json({ message: "Failed to seed database", error: String(error) });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
