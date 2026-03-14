import Clinic from "./models/clinic";
import User from "./models/user";
import Role from "./models/role";
import { hash } from "bcrypt";
import mongoose from "mongoose";
import config from "./config/config";


const clinics = [
  {
    "code": "clinic1",
    "name": "Green Valley Clinic"
  },
  {
    "code": "clinic2",
    "name": "Sunrise Medical Center"
  }
]

const seedClinic = async (clinicCode: string, clinicName: string) => {
  try {

    // 1️⃣ Check if clinic already exists
    const clinicExist = await Clinic.findOne({ code: clinicCode });

    if (clinicExist) {
      console.log(`Clinic ${clinicCode} already exists`);
      return clinicExist;
    }

    // 2️⃣ Create clinic
    const clinic = await Clinic.create({
      name: clinicName,
      code: clinicCode
    });

    console.log(`Clinic created: ${clinicName}`);

    // 3️⃣ Find admin role
    const adminRole = await Role.findOne({ name:'admin' });

    if (!adminRole) {
      throw new Error("Admin role not found. Please seed roles first.");
    }

    // 4️⃣ Hash password
    const password = await hash("123456", 12);

    // 5️⃣ Create clinic admin user
    const adminEmail = `admin.${clinicCode}@admin.com`;

    const user = await User.create({
      name: `Admin ${clinicName}`,
      email: adminEmail,
      password,
      role: adminRole._id,
      clinicId: clinic._id
    });

    console.log(`Admin user created: ${adminEmail}`);

    return clinic;

  } catch (error) {
    console.error("Clinic seed error:", error);
  }
};

const runSeeder = async () => {
  try {

    await mongoose.connect(config.mongo.url, { retryWrites: true, w: 'majority' });

    console.log("MongoDB connected");
    // seed clinics
    for (const clinic of clinics) {
      await seedClinic(clinic.code, clinic.name);
    }
    console.log("Seeding completed");

    process.exit();

  } catch (error) {
    console.error("Seed failed:", error);
    process.exit(1);
  }
};

runSeeder();