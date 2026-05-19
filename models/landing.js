
const mongoose = require("mongoose")

const landingSchema = new mongoose.Schema({
    title: String,
    subtitle: String,
    greeting: String,
    image: String,
    button: String,
    buttonLink: String,
    desc: String,
});
module.exports = mongoose.model("Landing", landingSchema);