const express = require("express");
const router = express.Router();
const Landing = require("../models/landing");

// GET all
router.get("/", async (req, res) => {
  try {
    const landings = await Landing.find();
    res.status(200).json(landings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST new
router.post("/", async (req, res) => {
  try {
    const landing = new Landing(req.body);
    const saved = await landing.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET one by ID
router.get("/:id", async (req, res) => {
  try {
    const landing = await Landing.findById(req.params.id);
    if (!landing) return res.status(404).json({ message: "Landing not found" });
    res.status(200).json(landing);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT update by ID
router.put("/:id", async (req, res) => {
  try {
    const landing = await Landing.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!landing) return res.status(404).json({ message: "Landing not found" });
    res.status(200).json(landing);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE by ID
router.delete("/:id", async (req, res) => {
  try {
    const landing = await Landing.findByIdAndDelete(req.params.id);
    if (!landing) return res.status(404).json({ message: "Landing not found" });
    res.status(200).json({ message: "Landing deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
