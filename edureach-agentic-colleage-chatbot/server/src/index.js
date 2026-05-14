const crypto = require("crypto");
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
const { readDb, writeDb } = require("./lib/store");
const { buildChatResponse } = require("./lib/chatReplies");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || "sphoorthy-dev-secret";

app.use(cors());
app.use(express.json());

function signToken(userId) {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: "7d" });
}

function sanitizeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    created_at: user.created_at
  };
}

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization || "";
  const [, token] = authHeader.split(" ");

  if (!token) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    const db = readDb();
    const user = db.users.find((entry) => entry.id === payload.userId);

    if (!user) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    req.user = user;
    next();
  } catch {
    return res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
}

app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "Sphoorthy API is running" });
});

app.post("/api/auth/register", async (req, res) => {
  const { name, email, password, phone } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: "Name, email, and password are required" });
  }

  if (String(password).length < 6) {
    return res.status(400).json({ success: false, message: "Password must be at least 6 characters long" });
  }

  const db = readDb();
  const normalizedEmail = String(email).trim().toLowerCase();

  if (db.users.some((user) => user.email.toLowerCase() === normalizedEmail)) {
    return res.status(409).json({ success: false, message: "An account with this email already exists" });
  }

  const passwordHash = await bcrypt.hash(String(password), 10);
  const user = {
    id: crypto.randomUUID(),
    name: String(name).trim(),
    email: normalizedEmail,
    passwordHash,
    phone: phone ? String(phone).trim() : undefined,
    created_at: new Date().toISOString()
  };

  db.users.push(user);
  writeDb(db);

  const token = signToken(user.id);
  res.status(201).json({
    success: true,
    message: "Registration successful",
    data: {
      token,
      user: sanitizeUser(user)
    }
  });
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: "Email and password are required" });
  }

  const db = readDb();
  const normalizedEmail = String(email).trim().toLowerCase();
  const user = db.users.find((entry) => entry.email.toLowerCase() === normalizedEmail);

  if (!user) {
    return res.status(401).json({ success: false, message: "Invalid email or password" });
  }

  const isMatch = await bcrypt.compare(String(password), user.passwordHash);
  if (!isMatch) {
    return res.status(401).json({ success: false, message: "Invalid email or password" });
  }

  const token = signToken(user.id);
  res.json({
    success: true,
    message: "Login successful",
    data: {
      token,
      user: sanitizeUser(user)
    }
  });
});

app.get("/api/auth/me", authMiddleware, (req, res) => {
  res.json({
    success: true,
    data: {
      user: sanitizeUser(req.user)
    }
  });
});

app.post("/api/chat/message", authMiddleware, async (req, res) => {
  const { message } = req.body;

  if (!message || !String(message).trim()) {
    return res.status(400).json({ success: false, message: "Message is required" });
  }

  const question = String(message).trim();
  const response = await buildChatResponse(question, { userId: req.user.id });
  const db = readDb();
  if (!Array.isArray(db.chatLogs)) {
    db.chatLogs = [];
  }
  if (!db.chatContexts || typeof db.chatContexts !== "object") {
    db.chatContexts = {};
  }
  db.chatLogs.push({
    id: crypto.randomUUID(),
    userId: req.user.id,
    question,
    intent: response.intent,
    department: response.context?.department || undefined,
    year: response.context?.year?.label || undefined,
    created_at: new Date().toISOString()
  });
  db.chatContexts[req.user.id] = response.context || {};
  writeDb(db);

  await new Promise((resolve) => setTimeout(resolve, 500));

  res.json({
    success: true,
    data: {
      message: response.message,
      response
    }
  });
});

app.post("/api/chat", async (req, res) => {
  const { message } = req.body;

  if (!message || !String(message).trim()) {
    return res.status(400).json({ reply: "Message is required" });
  }

  const response = await buildChatResponse(String(message).trim(), { userId: req.body?.userId });
  res.json({ reply: response.message, response });
});

app.post("/api/vapi/call", authMiddleware, (req, res) => {
  const { phoneNumber, preferredCourse } = req.body;

  if (!phoneNumber || !preferredCourse) {
    return res.status(400).json({ success: false, message: "Phone number and preferred course are required" });
  }

  const db = readDb();
  db.callRequests.push({
    id: crypto.randomUUID(),
    userId: req.user.id,
    name: req.user.name,
    email: req.user.email,
    phoneNumber: String(phoneNumber).trim(),
    preferredCourse: String(preferredCourse).trim(),
    created_at: new Date().toISOString(),
    status: "queued"
  });
  writeDb(db);

  res.json({
    success: true,
    message: "Call request submitted successfully",
    data: {
      phoneNumber: String(phoneNumber).trim(),
      preferredCourse: String(preferredCourse).trim()
    }
  });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ success: false, message: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Sphoorthy API running at http://localhost:${PORT}`);
});
