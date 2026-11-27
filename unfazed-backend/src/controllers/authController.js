// backend/controllers/authController.js
const Therapist = require("../models/Therapist");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

// POST /api/auth/register
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (password.length < 8) {
      return res.status(400).json({ message: "Password must be at least 8 characters" });
    }

    const normalizedEmail = String(email).toLowerCase().trim();

    const existing = await Therapist.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(409).json({ message: "An account with this email already exists" });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const therapist = await Therapist.create({
      name,
      email: normalizedEmail,
      passwordHash,
    });

    res.status(201).json({
      message: "Account created",
      therapist: {
        _id: therapist._id,
        name: therapist.name,
        email: therapist.email,
      },
      token: generateToken(therapist._id),
    });
  } catch (error) {
    console.error("Register error: - authcontroller.js:47", error);
    res.status(500).json({ message: "Registration failed" });
  }
};

// POST /api/auth/login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const normalizedEmail = String(email).toLowerCase().trim();

    const therapist = await Therapist.findOne({ email: normalizedEmail });

    if (!therapist) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, therapist.passwordHash);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    res.json({
      message: "Login successful",
      therapist: {
        _id: therapist._id,
        name: therapist.name,
        email: therapist.email,
      },
      token: generateToken(therapist._id),
    });
  } catch (error) {
    console.error("Login error: - authcontroller.js:85", error);
    res.status(500).json({ message: "Login failed" });
  }
};