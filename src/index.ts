import express, { Request, Response } from "express";
import cookieParser from "cookie-parser";
import crypto from "crypto";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cookieParser());

// In-memory veri depolama
interface User {
  username: string;
  salt: string;
  hash: string;
}

const users = new Map<string, User>();
// sessionId -> username
const sessions = new Map<string, string>();

// Yardımcı fonksiyon: şifreyi verilen salt ile scrypt kullanarak hash'ler
function hashPassword(password: string, salt: string): Buffer {
  return crypto.scryptSync(password, salt, 64);
}

// 1. POST /register
app.post("/register", (req: Request, res: Response) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: "username ve password gerekli." });
  }

  if (users.has(username)) {
    return res.status(409).json({ error: "Bu kullanıcı zaten var." });
  }

  // Rastgele 16 byte salt üret (hex string olarak 32 karakter)
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = hashPassword(password, salt).toString("hex");

  users.set(username, { username, salt, hash });

  return res.status(201).json({ message: "Kayıt başarılı.", username });
});

// 2. POST /login
app.post("/login", (req: Request, res: Response) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: "username ve password gerekli." });
  }

  const user = users.get(username);
  if (!user) {
    return res.status(401).json({ error: "Kullanıcı adı veya şifre hatalı." });
  }

  // Aynı salt ile gelen şifreyi hash'le ve timing-safe karşılaştır
  const storedHashBuffer = Buffer.from(user.hash, "hex");
  const inputHashBuffer = hashPassword(password, user.salt);

  const isPasswordValid =
    storedHashBuffer.length === inputHashBuffer.length &&
    crypto.timingSafeEqual(storedHashBuffer, inputHashBuffer);

  if (!isPasswordValid) {
    return res.status(401).json({ error: "Kullanıcı adı veya şifre hatalı." });
  }

  // Rastgele session ID üret ve sunucuda sakla
  const sessionId = crypto.randomBytes(32).toString("hex");
  sessions.set(sessionId, username);

  // Cookie flag'leri
  res.cookie("session_id", sessionId, {
    httpOnly: true,   // JS (document.cookie) ile erişimi engeller (XSS koruması)
    secure: true,     // Sadece HTTPS üzerinden gönderilir (curl testinde not: localhost'ta http için bazen false yapılır)
    sameSite: "lax",  // CSRF riskini azaltır
    maxAge: 1000 * 60 * 60, // 1 saat
  });

  return res.status(200).json({ message: "Giriş başarılı.", username });
});

// 3. GET /me
app.get("/me", (req: Request, res: Response) => {
  const sessionId = req.cookies?.session_id;

  if (!sessionId || !sessions.has(sessionId)) {
    return res.status(401).json({ error: "Oturum açmanız gerekiyor." });
  }

  const username = sessions.get(sessionId);
  return res.status(200).json({ username });
});

// 4. POST /logout
app.post("/logout", (req: Request, res: Response) => {
  const sessionId = req.cookies?.session_id;

  if (sessionId) {
    sessions.delete(sessionId);
  }

  res.clearCookie("session_id", {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
  });

  return res.status(200).json({ message: "Çıkış yapıldı." });
});

app.listen(PORT, () => {
  console.log(`Server http://localhost:${PORT} adresinde çalışıyor`);
});
