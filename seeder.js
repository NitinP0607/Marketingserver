import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import connectDB from "./config/db.js";
import User from "./models/userModel.js";

dotenv.config();

connectDB();

const createAdmin = async () => {
  try {

    const hashedPassword = await bcrypt.hash("123456", 10);

    await User.create({
      name: "Nitin",
      email: "patelnitiin1299@gmail.com",
      password: hashedPassword,
      role: "admin"
    });

    console.log("Admin Created Successfully");

    process.exit();

  } catch (error) {

    console.log(error.message);

    process.exit(1);

  }
};

createAdmin();