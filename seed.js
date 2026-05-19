const mongoose = require("mongoose");
const Nav = require("./models/nav");
const Footer = require("./models/footer");
const Landing = require("./models/landing");
require("dotenv").config();

const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/port";

const defaultNavs = [
  { name: "Home", link: "/home", isActive: true },
  { name: "About", link: "/about", isActive: true },
  { name: "Skills", link: "/skills", isActive: true },
  { name: "Work", link: "/work", isActive: true },
  { name: "Education", link: "/education", isActive: true },
  { name: "Contact", link: "/contact", isActive: true },
];

const defaultFooter = {
  header: "Portfolio",
  desc: "A passionate developer building amazing experiences.",
  title: "Contact Me",
  name: "Your Name",
  email: "hello@example.com",
  phone: "+123456789",
  place: "City, Country",
  socials: "LinkedIn, GitHub, Twitter",
  image: "logo.png"
};

async function seed() {
  try {
    await mongoose.connect(mongoUri);
    console.log("Seeding data...");

    // Clear and seed Nav
    await Nav.deleteMany({});
    await Nav.insertMany(defaultNavs);
    console.log("Navigation items seeded.");

    // Seed Footer if empty
    const footerCount = await Footer.countDocuments();
    if (footerCount === 0) {
      await Footer.create(defaultFooter);
      console.log("Default footer seeded.");
    }

    console.log("Seeding complete!");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
