import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const UPLOADS_DIR = path.join(__dirname, "..", "uploads");
const DATA_FILE = path.join(__dirname, "..", "data.json");

// Хелперы
const readData = () => JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
const writeData = (data) =>
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));

// 📥 Загрузить фото
export const uploadImage = (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "Файл не загружен" });
  }

  const caption = req.body.caption || req.file.originalname;
  const newItem = {
    id: req.file.filename,
    url: `/uploads/${req.file.filename}`,
    caption,
  };

  const data = readData();
  data.push(newItem);
  writeData(data);

  res.status(201).json(newItem);
};

// 📋 Получить все фото
export const getAllImages = (req, res) => {
  try {
    const data = readData();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Ошибка чтения данных" });
  }
};

// ✏️ Обновить подпись
export const updateImage = (req, res) => {
  const { id } = req.params;
  const { caption } = req.body;

  if (!caption?.trim()) {
    return res.status(400).json({ error: "Подпись обязательна" });
  }

  let data = readData();
  const index = data.findIndex((item) => item.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Фото не найдено" });
  }

  data[index].caption = caption.trim();
  writeData(data);
  res.json(data[index]);
};

// 🗑️ Удалить фото
export const deleteImage = (req, res) => {
  const { id } = req.params;
  let data = readData();
  const item = data.find((i) => i.id === id);
  if (!item) {
    return res.status(404).json({ error: "Фото не найдено" });
  }

  // Удаляем файл
  try {
    fs.unlinkSync(path.join(UPLOADS_DIR, item.id));
  } catch (err) {
    console.error("Не удалось удалить файл:", err);
  }

  // Удаляем из данных
  data = data.filter((i) => i.id !== id);
  writeData(data);
  res.status(204).end();
};
