const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const router = express.Router();

// Temporary in-memory storage (no MongoDB)
let users = [];

// REGISTER
router.post("/register", async (req, res) => {
  try {
    const hashed = await bcrypt.hash(req.body.password, 10);

    const user = {
      id: Date.now().toString(),
      email: req.body.email,
      password: hashed
    };

    users.push(user);

    res.json({
      message: "User registered successfully",
      user
    });

  } catch (err) {
    res.status(500).json({ error: "Registration failed" });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const user = users.find(u => u.email === req.body.email);

    if (!user) {
      return res.status(400).send("User not found");
    }

    const valid = await bcrypt.compare(req.body.password, user.password);

    if (!valid) {
      return res.status(400).send("Wrong password");
    }

    const token = jwt.sign({ id: user.id }, "secret");

    res.json({
      message: "Login successful",
      token
    });

  } catch (err) {
    res.status(500).json({ error: "Login failed" });
  }
});

module.exports = router;
// GET ALL USERS (Admin)
router.get("/users", (req, res) => {
  res.json(users);
});