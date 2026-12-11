import "dotenv/config";
import express from "express";
import cors from "cors";
import analyzeRoutes from "./routes/analyzeRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (req, res) => res.json({ ok: true }));
app.use("/api", analyzeRoutes);

app.use(errorHandler);

app.listen(PORT, () => console.log(`SpeakUp server running on :${PORT}`));
