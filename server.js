import express from "express"; // якщо в тебе type: "module" в package.json
// або
// const express = require("express");
import multer from "multer";
import cors from "cors";

const app = express();
app.use(cors());
const PORT = 3000;

// Налаштування збереження файлів
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// Маршрут для завантаження фото
app.post("/upload", upload.array("photos", 80), (req, res) => {
  res.json({ message: "Фотографії завантажені!", files: req.files });
});
app.listen(3000, () => console.log("Server started on port 3000"));
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Сервер працює!");
});

app.listen(PORT, () => {
  console.log(`Сервер запущено на http://localhost:${PORT}`);
});