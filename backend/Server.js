import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import dashboardRoutes
from "./routes/dashboardRoutes.js";
import startReminderService
from "./services/reminderService.js";

dotenv.config();

console.log("GROQ =", process.env.GROQ_API_KEY);

connectDB();

startReminderService();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/ai", aiRoutes);
app.use(
    "/api/dashboard",
    dashboardRoutes
);

app.get("/", (req, res) => {
  res.send("AI Task Manager API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server Running on ${PORT}`);
});