const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema({
    name: { type: String, required: true },
    image: { type: String, required: true },
});

skillSchema.index({ name: 1 }); // Index for searching skills

module.exports = mongoose.model("Skill", skillSchema, "skills");