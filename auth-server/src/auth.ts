import { betterAuth } from "better-auth";
import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false
    }
});

export const auth = betterAuth({
    database: pool,
    emailAndPassword: {
        enabled: true,
        autoSignIn: true,
    },
    user: {
        additionalFields: {
            softwareBackground: { type: "string", required: false },
            hardwareBackground: { type: "string", required: false },
            educationLevel: { type: "string", required: false },
            programmingExperience: { type: "string", required: false },
            roboticsBackground: { type: "string", required: false },
        },
    },
    trustedOrigins: [
        "http://localhost:3000",
        "http://localhost:8000",
        "http://localhost:5173",
    ],
});