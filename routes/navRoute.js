const express = require("express");
const router = express.Router();
const Nav = require("../models/nav");

// GET all
router.get("/", async (req, res) => {
  try {
    const navs = await Nav.find();
    res.status(200).json(navs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST new
router.post("/", async (req, res) => {
  try {
    const nav = new Nav(req.body);
    const saved = await nav.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET one by ID
router.get("/:id", async (req, res) => {
  try {
    const nav = await Nav.findById(req.params.id);
    if (!nav) return res.status(404).json({ message: "Nav item not found" });
    res.status(200).json(nav);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT update by ID
router.put("/:id", async (req, res) => {
  try {
    const nav = await Nav.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!nav) return res.status(404).json({ message: "Nav item not found" });
    res.status(200).json(nav);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE by ID
router.delete("/:id", async (req, res) => {
  try {
    const nav = await Nav.findByIdAndDelete(req.params.id);
    if (!nav) return res.status(404).json({ message: "Nav item not found" });
    res.status(200).json({ message: "Nav item deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;