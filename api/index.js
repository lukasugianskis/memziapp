const express = require("express");
const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");

const app = express();

// --- Available Dates API ---
const DATES_FILE = path.join(__dirname, "../available-dates-data.json");

function readDates() {
  try {
    return JSON.parse(fs.readFileSync(DATES_FILE, "utf8"));
  } catch (e) {
    return {};
  }
}

function writeDates(data) {
  fs.writeFileSync(DATES_FILE, JSON.stringify(data, null, 2), "utf8");
}

// Middleware
app.use(express.json());

// Get available dates
app.get("/api/available-dates", (req, res) => {
  res.json(readDates());
});

// Update available dates
app.post("/api/available-dates", (req, res) => {
  const { dates, password } = req.body;

  if (password !== "admin123") {
    return res.status(403).json({ error: "Unauthorized" });
  }

  if (!dates || typeof dates !== "object") {
    return res.status(400).json({ error: "Invalid data" });
  }

  writeDates(dates);
  res.json({ success: true });
});

// Email sending endpoint
app.post("/send-session-email", (req, res) => {
  const { recipient, subject, body } = req.body;

  if (!recipient || !subject || !body) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const py = spawn("python3", [
    path.join(__dirname, "../gmail_bot.py"),
    recipient,
    subject,
    body
  ]);

  let output = "";
  let error = "";

  py.stdout.on("data", (data) => {
    output += data.toString();
  });

  py.stderr.on("data", (data) => {
    error += data.toString();
  });

  py.on("close", (code) => {
    if (code === 0) {
      res.json({ success: true, output });
    } else {
      res.status(500).json({ error: error || "Failed to send email" });
    }
  });
});

// Serve home page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../docs/home.html"));
});

// Serve subjects index
app.get("/subjects/:subject", (req, res) => {
  const subjectPath = path.join(
    __dirname,
    `../docs/subjects/${req.params.subject}/index.html`
  );
  res.sendFile(subjectPath, (err) => {
    if (err) {
      res.status(404).send("Subject not found");
    }
  });
});

// Fallback to home page
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../docs/home.html"), (err) => {
    if (err) {
      res.status(500).send("Server error");
    }
  });
});

module.exports = app;
