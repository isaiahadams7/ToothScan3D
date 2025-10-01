import { storage } from "./storage";
import bcrypt from "bcrypt";
import fs from "fs/promises";
import path from "path";
import sharp from "sharp";

const SAMPLE_PASSWORD = "TestPass123!"; // Document this for testers

async function uploadImageToStorage(filePath: string, fileName: string): Promise<string> {
  try {
    const imageBuffer = await fs.readFile(filePath);
    const optimizedBuffer = await sharp(imageBuffer)
      .resize(1200, 1200, { fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 85 })
      .toBuffer();

    // For now, we'll store images as base64 URLs
    // In production, this would upload to object storage
    const base64 = optimizedBuffer.toString('base64');
    return `data:image/jpeg;base64,${base64}`;
  } catch (error) {
    console.error(`Error uploading ${fileName}:`, error);
    return "";
  }
}

async function seed() {
  console.log("🌱 Starting comprehensive database seed...");

  // Check if data already exists
  const existingDentistries = await storage.getAllDentistries();
  if (existingDentistries.length > 0) {
    console.log("⚠️  Database already seeded. Skipping...");
    return;
  }

  const hashedPassword = await bcrypt.hash(SAMPLE_PASSWORD, 10);

  // 1. Create Dentistries
  console.log("📍 Creating dentistries...");
  const dentistry1 = await storage.createDentistry({
    name: "Smile Dental Clinic",
    address: "123 Main St, New York, NY 10001",
    phone: "(212) 555-0100",
  });

  const dentistry2 = await storage.createDentistry({
    name: "Bright Smiles Dentistry",
    address: "456 Oak Ave, Los Angeles, CA 90001",
    phone: "(323) 555-0200",
  });

  const dentistry3 = await storage.createDentistry({
    name: "Perfect Teeth Dental Care",
    address: "789 Pine Rd, Chicago, IL 60601",
    phone: "(312) 555-0300",
  });

  console.log(`✅ Created ${[dentistry1, dentistry2, dentistry3].length} dentistries`);

  // 2. Create Dentist Users & Profiles
  console.log("👨‍⚕️ Creating dentist accounts...");
  
  const dentistUser1 = await storage.createUser({
    email: "dr.smith@smileclinic.com",
    password: hashedPassword,
    firstName: "John",
    lastName: "Smith",
    role: "dentist",
    authProvider: "local",
  });

  const dentist1 = await storage.createDentist({
    userId: dentistUser1.id,
    dentistryId: dentistry1.id,
    specialty: "General Dentistry",
    licenseNumber: "DDS-NY-12345",
  });

  const dentistUser2 = await storage.createUser({
    email: "dr.johnson@brightsmiles.com",
    password: hashedPassword,
    firstName: "Sarah",
    lastName: "Johnson",
    role: "dentist",
    authProvider: "local",
  });

  const dentist2 = await storage.createDentist({
    userId: dentistUser2.id,
    dentistryId: dentistry2.id,
    specialty: "Orthodontics",
    licenseNumber: "DDS-CA-67890",
  });

  const dentistUser3 = await storage.createUser({
    email: "dr.williams@perfectteeth.com",
    password: hashedPassword,
    firstName: "Michael",
    lastName: "Williams",
    role: "dentist",
    authProvider: "local",
  });

  const dentist3 = await storage.createDentist({
    userId: dentistUser3.id,
    dentistryId: dentistry3.id,
    specialty: "Endodontics",
    licenseNumber: "DDS-IL-11223",
  });

  console.log(`✅ Created 3 dentist accounts (Email: dr.smith@smileclinic.com, Password: ${SAMPLE_PASSWORD})`);

  // 3. Create Patient Users & Profiles
  console.log("🦷 Creating patient accounts...");

  const patientUser1 = await storage.createUser({
    email: "emma.wilson@email.com",
    password: hashedPassword,
    firstName: "Emma",
    lastName: "Wilson",
    role: "patient",
    authProvider: "local",
  });

  const patient1 = await storage.createPatient({
    userId: patientUser1.id,
    dentistryId: dentistry1.id,
    dentistId: dentist1.id,
    dateOfBirth: "1990-05-15",
  });

  const patientUser2 = await storage.createUser({
    email: "james.brown@email.com",
    password: hashedPassword,
    firstName: "James",
    lastName: "Brown",
    role: "patient",
    authProvider: "local",
  });

  const patient2 = await storage.createPatient({
    userId: patientUser2.id,
    dentistryId: dentistry1.id,
    dentistId: dentist1.id,
    dateOfBirth: "1985-09-22",
  });

  const patientUser3 = await storage.createUser({
    email: "olivia.davis@email.com",
    password: hashedPassword,
    firstName: "Olivia",
    lastName: "Davis",
    role: "patient",
    authProvider: "local",
  });

  const patient3 = await storage.createPatient({
    userId: patientUser3.id,
    dentistryId: dentistry2.id,
    dentistId: dentist2.id,
    dateOfBirth: "1995-03-10",
  });

  const patientUser4 = await storage.createUser({
    email: "liam.miller@email.com",
    password: hashedPassword,
    firstName: "Liam",
    lastName: "Miller",
    role: "patient",
    authProvider: "local",
  });

  const patient4 = await storage.createPatient({
    userId: patientUser4.id,
    dentistryId: dentistry3.id,
    dentistId: dentist3.id,
    dateOfBirth: "1988-11-30",
  });

  console.log(`✅ Created 4 patient accounts (Email: emma.wilson@email.com, Password: ${SAMPLE_PASSWORD})`);

  // 4. Upload Images and Create Image Records
  console.log("📸 Processing dental images...");

  const imageFiles = [
    { file: "dental_x-ray_teeth_r_75b85895.jpg", type: "x-ray", description: "Bitewing X-ray showing molars" },
    { file: "dental_x-ray_teeth_r_81b16942.jpg", type: "x-ray", description: "Periapical X-ray of front teeth" },
    { file: "dental_x-ray_teeth_r_ec7d61b0.jpg", type: "x-ray", description: "Full mouth X-ray series" },
    { file: "close_up_tooth_teeth_c4e115a4.jpg", type: "photo", description: "Intraoral photo - upper arch" },
    { file: "close_up_tooth_teeth_5ca49b81.jpg", type: "photo", description: "Close-up of dental work" },
    { file: "close_up_tooth_teeth_6070c96c.jpg", type: "photo", description: "Intraoral photo - lower arch" },
    { file: "panoramic_dental_x-r_9cf73b74.jpg", type: "panoramic", description: "Panoramic X-ray - full jaw" },
    { file: "panoramic_dental_x-r_55a179a6.jpg", type: "panoramic", description: "Panoramic X-ray with TMJ" },
  ];

  const patientDentistPairs = [
    { patient: patient1, dentist: dentist1 },
    { patient: patient2, dentist: dentist1 },
    { patient: patient3, dentist: dentist2 },
    { patient: patient4, dentist: dentist3 },
  ];
  const imageRecords = [];

  for (let i = 0; i < imageFiles.length; i++) {
    const imageFile = imageFiles[i];
    const { patient, dentist } = patientDentistPairs[i % patientDentistPairs.length];
    const imagePath = path.join(process.cwd(), "attached_assets", "stock_images", imageFile.file);

    try {
      const imageUrl = await uploadImageToStorage(imagePath, imageFile.file);
      
      if (imageUrl) {
        const imageRecord = await storage.createImage({
          patientId: patient.id,
          dentistId: dentist.id,
          fileName: imageFile.file,
          fileUrl: imageUrl,
          fileType: "image/jpeg",
          imageType: imageFile.type,
          caption: imageFile.description,
        });
        imageRecords.push(imageRecord);
        console.log(`  ✓ Uploaded ${imageFile.description}`);
      }
    } catch (error) {
      console.error(`  ✗ Failed to upload ${imageFile.file}:`, error);
    }
  }

  console.log(`✅ Created ${imageRecords.length} image records`);

  // 5. Create Reports with Realistic Findings
  console.log("📋 Creating dental reports...");

  const report1 = await storage.createReport({
    patientId: patient1.id,
    dentistId: dentist1.id,
    title: "Routine Dental Examination",
    findings: [
      "Cavity detected on tooth #14 (upper right first molar)",
      "Mild gingivitis observed in lower anterior region",
      "Previous filling on tooth #19 shows signs of wear",
    ],
    diagnosis: "Dental caries on #14, Gingivitis (mild), Worn restoration on #19",
    treatment: "Composite filling for cavity on tooth #14. Professional cleaning and improved oral hygiene instruction. Monitor filling on #19, consider replacement in 6 months. Follow-up appointment in 3 months. Patient reports sensitivity to cold on upper right side. Recommend fluoride treatment.",
  });

  const report2 = await storage.createReport({
    patientId: patient2.id,
    dentistId: dentist1.id,
    title: "Fractured Tooth Assessment",
    findings: [
      "Fractured cusp on tooth #30 (lower right first molar)",
      "Moderate tartar buildup on lower anterior teeth",
      "Healthy periodontal tissues overall",
    ],
    diagnosis: "Fractured tooth #30, Calculus deposits",
    treatment: "Crown preparation and placement for tooth #30. Deep cleaning (scaling and root planing). Dental X-rays to assess root structure. Return visit in 2 weeks for crown placement. Patient has dental insurance covering 80% of crown procedure. Pre-authorization obtained.",
  });

  const report3 = await storage.createReport({
    patientId: patient3.id,
    dentistId: dentist2.id,
    title: "Orthodontic Evaluation",
    findings: [
      "Malocclusion - Class II division 1",
      "Crowding in anterior maxilla",
      "Overjet of 6mm",
      "Deep overbite",
    ],
    diagnosis: "Class II malocclusion with crowding and increased overjet",
    treatment: "Comprehensive orthodontic treatment with braces. Estimated treatment time: 18-24 months. Possible extraction of premolars to create space. Monthly adjustment appointments. Retainer wear post-treatment. Patient is interested in clear aligners as alternative. Discussed pros and cons. Referred for orthodontic consultation.",
  });

  const report4 = await storage.createReport({
    patientId: patient4.id,
    dentistId: dentist3.id,
    title: "Root Canal Treatment Plan",
    findings: [
      "Necrotic pulp in tooth #8 (upper right central incisor)",
      "Periapical radiolucency visible on X-ray",
      "Patient reports history of trauma to tooth",
    ],
    diagnosis: "Pulpal necrosis with periapical periodontitis, tooth #8",
    treatment: "Root canal therapy on tooth #8. Post and core if needed for structural support. Porcelain crown after healing. Antibiotic prescription if infection spreads. Follow-up X-ray in 6 months. Patient experiencing intermittent pain and sensitivity. Root canal scheduled for next week. Prescribed ibuprofen for pain management.",
  });

  console.log(`✅ Created ${[report1, report2, report3, report4].length} detailed reports`);

  console.log("\n🎉 Seed completed successfully!");
  console.log("\n📝 Test Credentials:");
  console.log("   Password for all accounts: " + SAMPLE_PASSWORD);
  console.log("\n   Dentists:");
  console.log("   - dr.smith@smileclinic.com (Dr. John Smith - General Dentistry)");
  console.log("   - dr.johnson@brightsmiles.com (Dr. Sarah Johnson - Orthodontics)");
  console.log("   - dr.williams@perfectteeth.com (Dr. Michael Williams - Endodontics)");
  console.log("\n   Patients:");
  console.log("   - emma.wilson@email.com (Emma Wilson)");
  console.log("   - james.brown@email.com (James Brown)");
  console.log("   - olivia.davis@email.com (Olivia Davis)");
  console.log("   - liam.miller@email.com (Liam Miller)");
  console.log("\n✨ Database is ready for testing!\n");
}

// Export for use in API endpoint
export { seed };

// Run seed if this file is executed directly (not imported)
if (import.meta.url === `file://${process.argv[1]}`) {
  seed().catch(console.error);
}
