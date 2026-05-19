require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const multer = require("multer");
const fs = require("fs");
const cors = require("cors");

const app = express();
const port = process.env.PORT || 3000;
const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/port";

app.use(express.json());
app.use(cors());

// ── Multer Storage ──────────────────────────────────────────────────────────
const createStorage = (folder) =>
  multer.diskStorage({
    destination: (req, file, cb) => {
      const dir = `./upload/${folder}`;
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      cb(null, dir);
    },
    filename: (req, file, cb) => {
      const uniqueName = Date.now() + path.extname(file.originalname);
      cb(null, uniqueName);
    },
  });

const uploadImg  = multer({ storage: createStorage("img") });
const uploadIcon = multer({ storage: createStorage("icon") });

// Upload endpoints
app.post("/api/upload/img",  uploadImg.single("image"),  (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No file uploaded" });
  res.json({ filename: req.file.filename });
});

app.post("/api/upload/icon", uploadIcon.single("image"), (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No file uploaded" });
  res.json({ filename: req.file.filename });
});

// ── Static Files ─────────────────────────────────────────────────────────────
app.use("/img",  express.static("./upload/img"));
app.use("/icon", express.static("./upload/icon"));

// ── API Routes ────────────────────────────────────────────────────────────────
app.use("/api/projects",  require("./routes/projectRoute"));
app.use("/api/skills",    require("./routes/skillRoute"));
app.use("/api/nav",       require("./routes/navRoute"));
app.use("/api/about",     require("./routes/aboutRoute"));
app.use("/api/education", require("./routes/education"));
app.use("/api/landing",   require("./routes/landing"));
app.use("/api/contact",   require("./routes/contactRoute"));
app.use("/api/footer",    require("./routes/footerRoute"));

// ── MongoDB ───────────────────────────────────────────────────────────────────
mongoose
  .connect(mongoUri)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log(err));

// ── Error Handling Middleware ────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
    error: process.env.NODE_ENV === "development" ? err : {},
  });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

module.exports = app;