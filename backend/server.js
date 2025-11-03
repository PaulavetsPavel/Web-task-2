import express from "express";
import cors from "cors";
import path from "path";
import fs from "fs";
import imageRoutes from "./routes/imageRoutes.js";

const app = express();
const PORT = 3001;

// Создаём папки при старте
const UPLOADS_DIR = path.join(process.cwd(), "uploads");
const DATA_FILE = path.join(process.cwd(), "data.json");

if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });
if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, JSON.stringify([]));

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(UPLOADS_DIR));

// API
app.use("/api/images", imageRoutes);

app.listen(PORT, () => {
  console.log(`📸 Сервер запущен на http://localhost:${PORT}`);
});
