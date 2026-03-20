import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";

const app = express();
const PORT = 3001;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, "backend-data");
const USERS_FILE = path.join(DATA_DIR, "users.txt");

app.use(express.json());

async function ensureDataFile() {
  await fs.mkdir(DATA_DIR, { recursive: true });

  try {
    await fs.access(USERS_FILE);
  } catch {
    await fs.writeFile(USERS_FILE, "", "utf8");
  }
}

function hashPassword(password, salt) {
  return crypto.pbkdf2Sync(password, salt, 100000, 64, "sha512").toString("hex");
}

function generateSalt() {
  return crypto.randomBytes(16).toString("hex");
}

async function readUsers() {
  await ensureDataFile();
  const raw = await fs.readFile(USERS_FILE, "utf8");

  if (!raw.trim()) {
    return [];
  }

  return raw
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      try {
        return JSON.parse(line);
      } catch {
        return null;
      }
    })
    .filter(Boolean);
}

async function appendUser(userRecord) {
  await ensureDataFile();
  await fs.appendFile(USERS_FILE, `${JSON.stringify(userRecord)}\n`, "utf8");
}

function normalizeEmail(email) {
  return String(email || "")
    .trim()
    .toLowerCase();
}

app.get("/api/health", (_, res) => {
  res.json({ ok: true });
});

app.post("/api/auth/login", async (req, res) => {
  const email = normalizeEmail(req.body?.email);
  const password = String(req.body?.password || "");

  if (!email || !email.includes("@")) {
    return res.status(400).json({ error: "Valid email is required." });
  }

  if (!password || password.length < 6) {
    return res.status(400).json({ error: "Password must be at least 6 characters." });
  }

  const users = await readUsers();
  const existingUser = users.find((user) => user.email === email);

  if (existingUser) {
    const computedHash = hashPassword(password, existingUser.salt);
    if (computedHash !== existingUser.passwordHash) {
      return res.status(401).json({ error: "Invalid password for this email." });
    }

    return res.json({ ok: true, email, mode: "login" });
  }

  const salt = generateSalt();
  const passwordHash = hashPassword(password, salt);

  await appendUser({
    email,
    salt,
    passwordHash,
    createdAt: new Date().toISOString()
  });

  return res.json({ ok: true, email, mode: "register" });
});

app.listen(PORT, () => {
  console.log(`Auth server running on http://localhost:${PORT}`);
});
