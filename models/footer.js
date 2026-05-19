const mongoose = require("mongoose");
const footerSchema = new mongoose.Schema({
    header: String,
    desc: String,
    title: String,
    name: String,
    email: String,
    phone: String,
    place: String,
    socials: String,
    socialsLink: String,
    socialsIcon: String,
    image: String,
    button: String,

});
module.exports = mongoose.model("Footer", footerSchema);