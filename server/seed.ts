import { storage } from "./storage";

async function seed() {
  console.log("Seeding database...");

  const dentistry1 = await storage.createDentistry({
    name: "Smile Dental Clinic",
    address: "123 Main St, New York, NY 10001",
    phone: "(212) 555-0100",
    email: "contact@smileclinic.com",
  });

  const dentistry2 = await storage.createDentistry({
    name: "Bright Smiles Dentistry",
    address: "456 Oak Ave, Los Angeles, CA 90001",
    phone: "(323) 555-0200",
    email: "info@brightsmiles.com",
  });

  console.log("Created dentistries:", dentistry1.name, dentistry2.name);
  console.log("Seed completed!");
}

seed().catch(console.error);
