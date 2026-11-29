
require("dotenv").config();

const connectDB = require("../config/db");
const User = require("../models/User");

const createAdmin = async () => {
    try {
        await connectDB();

        const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
        const adminName = process.env.ADMIN_NAME?.trim();
        const adminPassword = process.env.ADMIN_PASSWORD;

        if (!adminEmail || !adminName || !adminPassword) {
            throw new Error("Please configure ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD in .env");
        }

        const existingAdmin = await User.findOne({ email: adminEmail });

        if (existingAdmin) {
            if (existingAdmin.role === "admin") {
                console.log("This account is already an Admin.");
            } else {
                console.log("This email belongs to an existing Customer account.");
                console.log("Admin promotion is required.");
            }
            return;
        }

        const admin = await User.create({
            name: adminName,
            email: adminEmail,
            password: adminPassword,
            role: "admin",
        });

        console.log("Admin account created successfully.");
        console.log("Admin email:", admin.email);
    } catch (error) {
        console.error("Admin setup failed:", error.message);
        process.exitCode = 1;
    } finally {
        const mongoose = require("mongoose");
        await mongoose.disconnect();
    }
};

createAdmin();
