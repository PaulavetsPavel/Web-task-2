import { Router } from "express";
import multer from "multer";
import path from "path";
import {
  uploadImage,
  getAllImages,
  updateImage,
  deleteImage,
} from "../controllers/imageController.js";

const router = Router();

// Настройка multer (можно вынести в отдельный файл)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(process.cwd(), "uploads"));
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const allowed = [".jpg", ".jpeg", ".png", ".gif", ".webp"];
    if (!allowed.includes(ext)) {
      return cb(new Error("Только изображения разрешены!"));
    }
    const name = `img-${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
    cb(null, name);
  },
});
const upload = multer({ storage });

// Роуты
router.get("/", getAllImages);
router.post("/", upload.single("image"), uploadImage);
router.patch("/:id", updateImage);
router.delete("/:id", deleteImage);

export default router;
