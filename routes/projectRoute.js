const express = require("express");
const router = express.Router();
const projectController = require("../controllers/projectController");
const { validateProject, validateId } = require("../middleware/validation");

// GET all
router.get("/", projectController.getAll);

// POST new
router.post("/", validateProject, projectController.create);

// GET one by ID
router.get("/:id", validateId, projectController.getById);

// PUT update by ID
router.put("/:id", validateId, validateProject, projectController.update);

// DELETE by ID
router.delete("/:id", validateId, projectController.delete);

module.exports = router;
