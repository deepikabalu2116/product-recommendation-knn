import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import cors from "cors";
import cookieParser from "cookie-parser";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "./src/lib/db.ts";
import { products, getRecommendations } from "./src/services/knnService.ts";
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
const JWT_SECRET = process.env.JWT_SECRET as string;
if (!JWT_SECRET) throw new Error("Set JWT_SECRET in .env.local");
async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(cors());
  app.use(cookieParser());

  // --- Auth Routes ---
  app.post("/api/signup", (req, res) => {
    const { username, email, password } = req.body;
    try {
      const hashedPassword = bcrypt.hashSync(password, 10);
      const stmt = db.prepare("INSERT INTO users (username, email, password) VALUES (?, ?, ?)");
      const result = stmt.run(username, email, hashedPassword);
      res.json({ success: true, userId: result.lastInsertRowid });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/login", (req, res) => {
    const { email, password } = req.body;
    try {
      const user: any = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
      if (!user || !bcrypt.compareSync(password, user.password)) {
        return res.status(401).json({ error: "Invalid credentials" });
      }
      const token = jwt.sign({ userId: user.id, username: user.username }, JWT_SECRET, { expiresIn: "1d" });
      res.cookie("token", token, { 
        httpOnly: true, 
        secure: true, 
        sameSite: "none",
        maxAge: 24 * 60 * 60 * 1000 // 1 day
      });
      res.json({ success: true, user: { id: user.id, username: user.username } });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/logout", (req, res) => {
    res.clearCookie("token");
    res.json({ success: true });
  });

  // Middleware to protect routes
  const authenticate = (req: any, res: any, next: any) => {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ error: "Unauthorized" });
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      req.user = decoded;
      next();
    } catch (error) {
      res.status(401).json({ error: "Unauthorized" });
    }
  };

  app.get("/api/me", (req: any, res) => {
    const token = req.cookies.token;
    if (!token) return res.json({ user: null });
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      res.json({ user: decoded });
    } catch (error) {
      res.json({ user: null });
    }
  });

  // --- Product Routes ---
  app.get("/api/products", (req, res) => {
    const q = typeof req.query.q === "string" ? req.query.q.trim().toLowerCase() : "";
    const category = typeof req.query.category === "string" ? req.query.category : "All";
    const maxPrice = req.query.maxPrice ? Number(req.query.maxPrice) : 2500;

    const filtered = products.filter((p) => {
      if (category !== "All" && p.category.toLowerCase() !== category.toLowerCase()) return false;
      if (!Number.isNaN(maxPrice) && p.price > maxPrice) return false;
      if (!q) return true;
      const haystack = [p.name, p.brand, p.category, p.description, ...p.keywords].join(" ").toLowerCase();
      return q.split(/\s+/).every((token) => haystack.includes(token));
    });

    res.json(filtered);
  });

  app.post("/api/predict", (req, res) => {
    const { productName, maxPrice } = req.body;
    const target = products.find(p => p.name === productName);
    if (!target) return res.status(404).json({ error: "Product not found" });
    const parsedMax = typeof maxPrice === "number" ? maxPrice : undefined;
    const recommendations = getRecommendations(target, 5, parsedMax);
    res.json(recommendations);
  });

  // --- Wishlist Routes ---
  app.get("/api/wishlist", authenticate, (req: any, res) => {
    const items = db.prepare("SELECT product_name FROM wishlist WHERE user_id = ?").all(req.user.userId);
    res.json(items.map((i: any) => i.product_name));
  });

  app.post("/api/wishlist/add", authenticate, (req: any, res) => {
    const { productName } = req.body;
    if (!productName) return res.status(400).json({ error: "Product name required" });
    try {
      db.prepare("INSERT OR IGNORE INTO wishlist (user_id, product_name) VALUES (?, ?)").run(req.user.userId, productName);
      res.json({ success: true });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/wishlist/remove", authenticate, (req: any, res) => {
    const { productName } = req.body;
    db.prepare("DELETE FROM wishlist WHERE user_id = ? AND product_name = ?").run(req.user.userId, productName);
    res.json({ success: true });
  });

  // --- Ratings & Reviews ---
  app.post("/api/rate", authenticate, (req: any, res) => {
    const { productName, rating } = req.body;
    db.prepare(`
      INSERT INTO ratings (user_id, product_name, rating) 
      VALUES (?, ?, ?) 
      ON CONFLICT(user_id, product_name) DO UPDATE SET rating = excluded.rating
    `).run(req.user.userId, productName, rating);
    res.json({ success: true });
  });

  app.get("/api/ratings/:productName", (req, res) => {
    const result: any = db.prepare("SELECT AVG(rating) as avgRating FROM ratings WHERE product_name = ?").get(req.params.productName);
    res.json({ avgRating: result.avgRating || 0 });
  });

  app.post("/api/review", authenticate, (req: any, res) => {
    const { productName, reviewText } = req.body;
    db.prepare("INSERT INTO reviews (user_id, product_name, review_text) VALUES (?, ?, ?)").run(req.user.userId, productName, reviewText);
    res.json({ success: true });
  });

  app.get("/api/reviews/:productName", (req, res) => {
    const reviews = db.prepare(`
      SELECT r.*, u.username 
      FROM reviews r 
      JOIN users u ON r.user_id = u.id 
      WHERE r.product_name = ? 
      ORDER BY r.created_at DESC
    `).all(req.params.productName);
    res.json(reviews);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
