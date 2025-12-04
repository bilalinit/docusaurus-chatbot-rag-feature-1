import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { auth } from "./auth";

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(express.json());

app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://localhost:8000",
      "http://localhost:5173",
    ],
    credentials: true,
  })
);

app.get("/", (req, res) => {
  res.send("Auth Server is running!");
});

// Better Auth routes
app.use("/api/auth", auth.server.express());

// Example user routes (can be integrated with Better Auth's session)
app.get("/api/user/me", auth.authenticate(), async (req, res) => {
  res.json(req.user);
});

app.post("/api/user/update", auth.authenticate(), async (req, res, next) => {
  try {
    const { id } = req.user;
    const { softwareBackground, hardwareBackground, educationLevel, programmingExperience, roboticsBackground } = req.body;

    await auth.server.updateUser(id, {
      softwareBackground,
      hardwareBackground,
      educationLevel,
      programmingExperience,
      roboticsBackground,
    });

    res.json({ message: "User profile updated successfully" });
  } catch (error) {
    console.error("Error updating user profile:", error);
    next(error); // Pass error to the error handling middleware
  }
});

app.listen(port, () => {
  console.log(`Auth Server listening on port ${port}`); // Use console.log for now, can be replaced by a proper logger later
});

// Basic Error Handling Middleware
app.use((err: any, req: any, res: any, next: any) => {
  console.error(err.stack); // Log the error stack
  res.status(500).send('Something broke!');
});
