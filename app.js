const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// TEMP: MongoDB disabled
// mongoose.connect("mongodb://127.0.0.1:27017/saas");

const authRoutes = require("./routes/auth");
app.use("/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
// Temporary project storage
let projects = [];

// Add project
app.post("/projects", (req, res) => {
  const project = {
    id: Date.now().toString(),
    name: req.body.name
  };

  projects.push(project);
  res.json(projects);
});

// Get all projects
app.get("/projects", (req, res) => {
  res.json(projects);
});