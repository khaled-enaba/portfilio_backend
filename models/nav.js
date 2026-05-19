const mongoose = require("mongoose");

const navSchema = new mongoose.Schema({
    name: {type: String, required: true},
    link: {type: String, required: true},
    icon: String,
    isActive: {type: Boolean},
}); 

module.exports = mongoose.model("Nav", navSchema);