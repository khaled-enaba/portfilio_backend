
const mongoose = require("mongoose");
const contactSchema = new mongoose.Schema({
    name:    { type: String, required: true },
    email:   { type: String, required: true },
    phone:   String,
    message: { type: String, required: true },
}, { timestamps: true });

contactSchema.index({ createdAt: -1 }); // Index for sorting messages

module.exports = mongoose.model("Contact", contactSchema, "contacts");
