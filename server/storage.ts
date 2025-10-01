import { db } from "./db";
import { eq, and, sql } from "drizzle-orm";
import {
  users,
  dentistries,
  dentists,
  patients,
  reports,
  images,
  type User,
  type UpsertUser,
  type Dentistry,
  type InsertDentistry,
  type Dentist,
  type InsertDentist,
  type Patient,
  type InsertPatient,
  type Report,
  type InsertReport,
  type Image,
  type InsertImage,
} from "@shared/schema";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: UpsertUser): Promise<User>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserRole(id: string, role: string): Promise<User | undefined>;
  
  getAllDentistries(): Promise<Dentistry[]>;
  getDentistry(id: string): Promise<Dentistry | undefined>;
  createDentistry(dentistry: InsertDentistry): Promise<Dentistry>;
  
  getDentistsByDentistry(dentistryId: string): Promise<(Dentist & { user: User })[]>;
  getDentist(id: string): Promise<Dentist | undefined>;
  getDentistByUserId(userId: string): Promise<Dentist | undefined>;
  createDentist(dentist: InsertDentist): Promise<Dentist>;
  
  getPatient(id: string): Promise<Patient | undefined>;
  getPatientByUserId(userId: string): Promise<Patient | undefined>;
  createPatient(patient: InsertPatient): Promise<Patient>;
  getPatientsByDentist(dentistId: string): Promise<(Patient & { user: User })[]>;
  
  getReportsByPatient(patientId: string): Promise<Report[]>;
  getLatestReportByPatient(patientId: string): Promise<Report | undefined>;
  createReport(report: InsertReport): Promise<Report>;
  
  getImagesByPatient(patientId: string): Promise<Image[]>;
  createImage(image: InsertImage): Promise<Image>;
}

export class DbStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.email, email));
    return result[0];
  }

  async createUser(userData: UpsertUser): Promise<User> {
    const [user] = await db.insert(users).values(userData).returning();
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async updateUserRole(id: string, role: string): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set({ role, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async getAllDentistries(): Promise<Dentistry[]> {
    return await db.select().from(dentistries);
  }

  async getDentistry(id: string): Promise<Dentistry | undefined> {
    const result = await db.select().from(dentistries).where(eq(dentistries.id, id));
    return result[0];
  }

  async createDentistry(dentistry: InsertDentistry): Promise<Dentistry> {
    const result = await db.insert(dentistries).values(dentistry).returning();
    return result[0];
  }

  async getDentistsByDentistry(dentistryId: string): Promise<(Dentist & { user: User })[]> {
    const result = await db
      .select()
      .from(dentists)
      .innerJoin(users, eq(dentists.userId, users.id))
      .where(eq(dentists.dentistryId, dentistryId));
    
    return result.map(r => ({
      ...r.dentists,
      user: r.users,
    }));
  }

  async getDentist(id: string): Promise<Dentist | undefined> {
    const result = await db.select().from(dentists).where(eq(dentists.id, id));
    return result[0];
  }

  async getDentistByUserId(userId: string): Promise<Dentist | undefined> {
    const result = await db.select().from(dentists).where(eq(dentists.userId, userId));
    return result[0];
  }

  async createDentist(dentist: InsertDentist): Promise<Dentist> {
    const result = await db.insert(dentists).values(dentist).returning();
    return result[0];
  }

  async getPatient(id: string): Promise<Patient | undefined> {
    const result = await db.select().from(patients).where(eq(patients.id, id));
    return result[0];
  }

  async getPatientByUserId(userId: string): Promise<Patient | undefined> {
    const result = await db.select().from(patients).where(eq(patients.userId, userId));
    return result[0];
  }

  async createPatient(patient: InsertPatient): Promise<Patient> {
    const result = await db.insert(patients).values(patient).returning();
    return result[0];
  }

  async getPatientsByDentist(dentistId: string): Promise<(Patient & { user: User })[]> {
    const result = await db
      .select()
      .from(patients)
      .innerJoin(users, eq(patients.userId, users.id))
      .where(eq(patients.dentistId, dentistId));
    
    return result.map(r => ({
      ...r.patients,
      user: r.users,
    }));
  }

  async getReportsByPatient(patientId: string): Promise<Report[]> {
    return await db
      .select()
      .from(reports)
      .where(eq(reports.patientId, patientId))
      .orderBy(sql`${reports.reportDate} DESC`);
  }

  async getLatestReportByPatient(patientId: string): Promise<Report | undefined> {
    const result = await db
      .select()
      .from(reports)
      .where(eq(reports.patientId, patientId))
      .orderBy(sql`${reports.reportDate} DESC`)
      .limit(1);
    return result[0];
  }

  async createReport(report: InsertReport): Promise<Report> {
    const result = await db.insert(reports).values(report).returning();
    return result[0];
  }

  async getImagesByPatient(patientId: string): Promise<Image[]> {
    return await db
      .select()
      .from(images)
      .where(eq(images.patientId, patientId))
      .orderBy(images.uploadedAt);
  }

  async createImage(image: InsertImage): Promise<Image> {
    const result = await db.insert(images).values(image).returning();
    return result[0];
  }
}

export const storage = new DbStorage();
