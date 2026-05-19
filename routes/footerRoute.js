const express = require("express");
const router = express.Router();
const Footer = require("../models/footer");

// GET all
router.get("/", async (req, res) => {
  try {
    const footers = await Footer.find();
    res.status(200).json(footers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST new
router.post("/", async (req, res) => {
  try {
    const footer = new Footer(req.body);
    const saved = await footer.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET one by ID
router.get("/:id", async (req, res) => {
  try {
    const footer = await Footer.findById(req.params.id);
    if (!footer) return res.status(404).json({ message: "Footer not found" });
    res.status(200).json(footer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT update by ID
router.put("/:id", async (req, res) => {
  try {
    const footer = await Footer.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!footer) return res.status(404).json({ message: "Footer not found" });
    res.status(200).json(footer);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE by ID
router.delete("/:id", async (req, res) => {
  try {
    const footer = await Footer.findByIdAndDelete(req.params.id);
    if (!footer) return res.status(404).json({ message: "Footer not found" });
    res.status(200).json({ message: "Footer deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;