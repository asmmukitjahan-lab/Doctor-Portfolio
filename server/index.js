import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import cors from "cors";
import { readDb, writeDb } from "./store.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, "..", "dist");
const PORT = Number(process.env.PORT) || 5000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "sharmin2026";

const VALID_STATUSES = new Set([
  "Pending",
  "Confirmed",
  "Completed",
  "Cancelled",
]);

const activeTokens = new Set();

const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" }));

function normalizeBdPhone(phone = "") {
  const cleaned = String(phone).replace(/[\s-]/g, "");
  if (cleaned.startsWith("+880")) return `0${cleaned.slice(4)}`;
  if (cleaned.startsWith("880")) return `0${cleaned.slice(3)}`;
  return cleaned;
}

function isValidBdPhone(phone = "") {
  return /^(\+?880|0)1[3-9]\d{8}$/.test(String(phone).replace(/[\s-]/g, ""));
}

function isThursday(isoDate) {
  const d = new Date(`${isoDate}T00:00:00`);
  return !Number.isNaN(d.getTime()) && d.getDay() === 4;
}

function isPastDate(isoDate) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const chosen = new Date(`${isoDate}T00:00:00`);
  return Number.isNaN(chosen.getTime()) || chosen < today;
}

function requireAdmin(req, res, next) {
  const authHeader = req.headers.authorization || "";
  const bearer = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : "";
  const token = bearer || req.headers["x-admin-token"];

  if (!token || !activeTokens.has(token)) {
    return res.status(401).json({ error: "Unauthorized. Please log in." });
  }
  return next();
}

// Health check
app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "dr-sharmin-portfolio-api",
    timestamp: new Date().toISOString(),
  });
});

// Create appointment
app.post("/api/appointments", (req, res) => {
  const {
    name = "",
    phone = "",
    date = "",
    type = "",
    age = "",
    gender = "",
    message = "",
  } = req.body || {};

  const errors = {};
  if (String(name).trim().length < 3) {
    errors.name = "Enter the patient's full name (at least 3 characters).";
  }
  if (!isValidBdPhone(phone)) {
    errors.phone = "Enter a valid Bangladesh mobile number, e.g. 01XXXXXXXXX.";
  }
  if (!date) {
    errors.date = "Choose a preferred date.";
  } else if (isPastDate(date)) {
    errors.date = "Choose today or a later date.";
  } else if (isThursday(date)) {
    errors.date = "The clinic is closed on Thursdays. Choose another day.";
  }
  if (!String(type).trim()) {
    errors.type = "Select a consultation type.";
  }
  if (String(message).length > 500) {
    errors.message = "Keep the message under 500 characters.";
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ error: "Validation failed", errors });
  }

  const normalizedPhone = normalizeBdPhone(phone);
  const db = readDb();

  const duplicate = db.appointments.find(
    (a) =>
      a.normalizedPhone === normalizedPhone &&
      a.date === date &&
      a.status !== "Cancelled"
  );
  if (duplicate) {
    return res.status(409).json({
      error: `An appointment (${duplicate.id}) already exists for this phone number on ${date}.`,
    });
  }

  const sameDayCount = db.appointments.filter(
    (a) => a.date === date && a.status !== "Cancelled"
  ).length;

  const year = new Date().getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  const appointment = {
    id: `APT-${year}-${rand}`,
    name: String(name).trim(),
    phone: String(phone).trim(),
    normalizedPhone,
    date,
    type: String(type).trim(),
    age: String(age).trim(),
    gender: String(gender).trim(),
    message: String(message).trim(),
    serial: sameDayCount + 1,
    status: "Pending",
    doctorNotes: "",
    createdAt: new Date().toISOString(),
  };

  db.appointments.unshift(appointment);
  writeDb(db);

  return res.status(201).json({
    message: "Appointment request received.",
    appointment,
  });
});

// Track appointment by Reference ID or Phone
app.get("/api/appointments/track", (req, res) => {
  const ref = String(req.query.ref || "").trim().toUpperCase();
  const phone = normalizeBdPhone(String(req.query.phone || "").trim());

  if (!ref && !phone) {
    return res
      .status(400)
      .json({ error: "Provide an Appointment ID or Phone number." });
  }

  const db = readDb();
  const matches = db.appointments
    .filter((a) => {
      if (ref && a.id.toUpperCase() === ref) return true;
      if (phone && a.normalizedPhone === phone) return true;
      return false;
    })
    .map((a) => ({
      id: a.id,
      name: a.name,
      date: a.date,
      type: a.type,
      serial: a.serial,
      status: a.status,
      doctorNotes: a.doctorNotes,
      createdAt: a.createdAt,
    }));

  return res.json({ appointments: matches });
});

// Contact / Quick inquiry message
app.post("/api/contact", (req, res) => {
  const { name = "", email = "", phone = "", message = "" } = req.body || {};

  const errors = {};
  if (String(name).trim().length < 2) {
    errors.name = "Please enter your name.";
  }
  if (!String(email).trim() && !String(phone).trim()) {
    errors.contact = "Please provide an email address or phone number.";
  }
  if (String(message).trim().length < 5) {
    errors.message = "Please enter a brief message (at least 5 characters).";
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ error: "Validation failed", errors });
  }

  const db = readDb();
  const entry = {
    id: `MSG-${Date.now()}`,
    name: String(name).trim(),
    email: String(email).trim(),
    phone: String(phone).trim(),
    message: String(message).trim(),
    read: false,
    createdAt: new Date().toISOString(),
  };

  db.messages.unshift(entry);
  writeDb(db);

  return res.status(201).json({
    message: "Your inquiry has been sent to the clinic.",
    entry,
  });
});

// Admin auth
app.post("/api/admin/login", (req, res) => {
  const { password = "" } = req.body || {};
  if (String(password) !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: "Incorrect doctor portal passcode." });
  }
  const token = crypto.randomBytes(24).toString("hex");
  activeTokens.add(token);
  return res.json({ token });
});

app.post("/api/admin/logout", requireAdmin, (req, res) => {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : req.headers["x-admin-token"];
  if (token) activeTokens.delete(token);
  res.json({ ok: true });
});

// Admin overview
app.get("/api/admin/overview", requireAdmin, (_req, res) => {
  const db = readDb();
  const stats = {
    totalAppointments: db.appointments.length,
    pending: db.appointments.filter((a) => a.status === "Pending").length,
    confirmed: db.appointments.filter((a) => a.status === "Confirmed").length,
    completed: db.appointments.filter((a) => a.status === "Completed").length,
    cancelled: db.appointments.filter((a) => a.status === "Cancelled").length,
    unreadMessages: db.messages.filter((m) => !m.read).length,
  };
  res.json({
    appointments: db.appointments,
    messages: db.messages,
    stats,
  });
});

// Admin update appointment
app.patch("/api/admin/appointments/:id", requireAdmin, (req, res) => {
  const { id } = req.params;
  const { status, doctorNotes } = req.body || {};

  const db = readDb();
  const idx = db.appointments.findIndex((a) => a.id === id);
  if (idx === -1) {
    return res.status(404).json({ error: "Appointment not found." });
  }

  if (status && !VALID_STATUSES.has(status)) {
    return res.status(400).json({ error: "Invalid appointment status." });
  }

  db.appointments[idx] = {
    ...db.appointments[idx],
    ...(status ? { status } : {}),
    ...(typeof doctorNotes === "string"
      ? { doctorNotes: doctorNotes.trim() }
      : {}),
    updatedAt: new Date().toISOString(),
  };

  writeDb(db);
  return res.json({ appointment: db.appointments[idx] });
});

// Admin delete appointment
app.delete("/api/admin/appointments/:id", requireAdmin, (req, res) => {
  const { id } = req.params;
  const db = readDb();
  const before = db.appointments.length;
  db.appointments = db.appointments.filter((a) => a.id !== id);
  if (db.appointments.length === before) {
    return res.status(404).json({ error: "Appointment not found." });
  }
  writeDb(db);
  return res.json({ ok: true });
});

// Admin mark message read
app.patch("/api/admin/messages/:id", requireAdmin, (req, res) => {
  const { id } = req.params;
  const db = readDb();
  const idx = db.messages.findIndex((m) => m.id === id);
  if (idx === -1) {
    return res.status(404).json({ error: "Message not found." });
  }
  db.messages[idx] = { ...db.messages[idx], read: Boolean(req.body?.read ?? true) };
  writeDb(db);
  return res.json({ entry: db.messages[idx] });
});

// Admin delete message
app.delete("/api/admin/messages/:id", requireAdmin, (req, res) => {
  const { id } = req.params;
  const db = readDb();
  db.messages = db.messages.filter((m) => m.id !== id);
  writeDb(db);
  return res.json({ ok: true });
});

// Serve built frontend if dist/ exists
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.use((req, res, next) => {
    if (req.method !== "GET" || req.path.startsWith("/api/")) return next();
    return res.sendFile(path.join(DIST_DIR, "index.html"));
  });
}

app.listen(PORT, () => {
  console.log(`Doctor Portfolio API listening on http://localhost:${PORT}`);
});
