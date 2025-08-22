const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const bodyParser = require("body-parser");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Endpoint for form submission
app.post("/api/apply", async (req, res) => {
  const formData = req.body;

  // Create transporter
  const transporter = nodemailer.createTransport({
    service: "gmail", // or 'outlook', 'yahoo' etc
    auth: {
      user: process.env.EMAIL_USER, // your email
      pass: process.env.EMAIL_PASS, // your app password
    },
  });

  // Email content
  const mailOptions = {
    from: `"Girlfriend Application Bot" <${process.env.EMAIL_USER}>`,
    to: process.env.RECEIVER_EMAIL, // where you want to receive apps
    subject: `New Girlfriend Application from ${formData.name}`,
    html: `
      <h2>💌 New Application Received!</h2>
      <p><b>Name:</b> ${formData.name}</p>
      <p><b>Age:</b> ${formData.age}</p>
      <p><b>Instagram:</b> ${formData.instagram}</p>
      <p><b>Zodiac:</b> ${formData.zodiac}</p>
      <p><b>Cuddle Rating:</b> ${formData.cuddleRating}/5</p>
      <p><b>Pun Tolerance:</b> ${formData.punTolerance}/5</p>
      <p><b>Shares Food:</b> ${formData.sharesFood ? "Yes" : "No"}</p>
      <p><b>Handles Weirdness:</b> ${formData.handlesWeirdness ? "Yes" : "No"}</p>
      <p><b>Shower Singing Reaction:</b> ${formData.showerSingingReaction}</p>
      <p><b>Ideal Date:</b> ${formData.idealDate}</p>
      <p><b>Pet Approval:</b> ${formData.petApproval ? "Yes" : "No"}</p>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: "Application sent successfully!" });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({ error: "Failed to send application" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
