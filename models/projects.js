const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
   title: { type: String, required: true },
  image: { type: String, required: true },
  desc: { type: String, required: true },
  live: { type: String },
  github: { type: String }
}, { timestamps: true }

);

projectSchema.index({ createdAt: -1 }); // Index for sorting by creation date

module.exports = mongoose.model("Project", projectSchema);