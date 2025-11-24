const express = require("express");
const bodyParser = require("body-parser");
const nodemailer = require("nodemailer");
const path = require("path");
require("dotenv").config();

// Create the Express app
const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

// Serve public folder
app.use(express.static(path.join(__dirname, "public")));

// Contact form route
app.post("/contact", async (req, res) => {
  const { name, email, message } = req.body;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.MY_EMAIL,       // your Gmail
      pass: process.env.APP_PASSWORD,   // your App Password
    },
  });

  const mailOptions = {
    from: process.env.MY_EMAIL,
    replyTo: email,
    to: process.env.DEST_EMAIL,
    subject: `New contact form message from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.send("Message sent successfully!.");
  } catch (error) {
    console.error(error);
    res.send("Error sending message. Check server console.");
  }
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
