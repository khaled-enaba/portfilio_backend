const express = require("express");
const router = express.Router();
const About = require("../models/aboutMe");

// GET all
router.get("/", async (req, res) => {
  try {
    const abouts = await About.find();
    res.status(200).json(abouts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST new
router.post("/", async (req, res) => {
  try {
    const about = new About(req.body);
    const saved = await about.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET one by ID
router.get("/:id", async (req, res) => {
  try {
    const about = await About.findById(req.params.id);
    if (!about) return res.status(404).json({ message: "About not found" });
    res.status(200).json(about);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT update by ID
router.put("/:id", async (req, res) => {
  try {
    const about = await About.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!about) return res.status(404).json({ message: "About not found" });
    res.status(200).json(about);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE by ID
router.delete("/:id", async (req, res) => {
  try {
    const about = await About.findByIdAndDelete(req.params.id);
    if (!about) return res.status(404).json({ message: "About not found" });
    res.status(200).json({ message: "About deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;