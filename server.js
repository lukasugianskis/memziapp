const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");

// ✅ CREATE APP + SERVER + IO (THIS WAS MISSING)
const app = express();
const server = http.createServer(app);
const io = new Server(server);

// --- Available Dates API ---
const DATES_FILE = path.join(__dirname, "available-dates-data.json");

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

// Middleware (PUT BEFORE ROUTES)
app.use(express.json());
app.use(express.static(__dirname)); // Serve all static files from root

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

let users = [];

// Email sending endpoint
app.post("/send-session-email", (req, res) => {
  const { recipient, subject, body } = req.body;

  if (!recipient || !subject || !body) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const py = spawn("python3", ["gmail_bot.py", recipient, subject, body]);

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

// Socket.io
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("join-call", () => {
    users.push(socket.id);
    socket.emit("all-users", users.filter(id => id !== socket.id));
  });

  socket.on("offer", (data) => {
    io.to(data.to).emit("offer", {
      offer: data.offer,
      from: socket.id,
    });
  });

  socket.on("answer", (data) => {
    io.to(data.to).emit("answer", {
      answer: data.answer,
      from: socket.id,
    });
  });

  socket.on("ice-candidate", (data) => {
    io.to(data.to).emit("ice-candidate", data);
  });

  socket.on("disconnect", () => {
    users = users.filter((id) => id !== socket.id);
    console.log("User disconnected:", socket.id);
  });
});

// Start server
server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});