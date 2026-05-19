const mongoose = require("mongoose");
const aboutSchema = new mongoose.Schema({
    name: String,
    title: String,
    image: String,
    desc: String,
    place: String,
    email: String,
    phone: String,

    
});

module.exports = mongoose.model("About", aboutSchema);
