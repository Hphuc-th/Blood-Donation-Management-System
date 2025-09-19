const nodemailer = require("nodemailer");
require("dotenv").config();

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: process.env.SMTP_SECURE === "true", // true cho 465, false cho 587
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Kiểm tra kết nối
transporter
  .verify()
  .then(() => console.log("📧 Gmail SMTP ready"))
  .catch((err) => console.error("SMTP verify error:", err));

module.exports = { transporter };
