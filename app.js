const express = require("express");
const path = require("path");
const fs = require("fs");
const session = require("express-session");

const app = express();
const PORT = 4000;

// parse JSON
app.use(express.json());

// session (simple login)
app.use(
  session({
    secret: "playmanity-secret-2025",
    resave: false,
    saveUninitialized: false,
  })
);

// serve frontend from /public
app.use(express.static(path.join(__dirname, "public")));

const productsPath = path.join(__dirname, "public", "api", "products.json");

// helpers
function readProducts() {
  const raw = fs.readFileSync(productsPath, "utf8");
  const json = JSON.parse(raw);
  return Array.isArray(json) ? json : (json.products || []);
}
function writeProducts(products) {
  fs.writeFileSync(productsPath, JSON.stringify(products, null, 2), "utf8");
}

// auth middleware
function requireLogin(req, res, next) {
  if (req.session?.user) return next();
  return res.status(401).json({ error: "Not logged in" });
}

/* =========================
   AUTH API
========================= */

// login (username/password)
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  // ✅ change these to whatever you want
  if (username === "admin" && password === "user") {
    req.session.user = { username: "admin", role: "admin" };
    return res.json({ ok: true, message: "Login successful", user: req.session.user });
  }

  return res.status(401).json({ ok: false, message: "Login failed" });
});

app.post("/api/logout", (req, res) => {
  req.session.destroy(() => {
    res.json({ ok: true });
  });
});

app.get("/api/me", (req, res) => {
  res.json({ user: req.session.user || null });
});

/* =========================
   PRODUCTS API (CRUD)
========================= */

// READ all (public)
app.get("/api/products", (req, res) => {
  try {
    const products = readProducts();
    res.json(products);
  } catch {
    res.status(500).json({ error: "Cannot read products.json" });
  }
});

// READ one (public)
app.get("/api/products/:id", (req, res) => {
  const products = readProducts();
  const item = products.find((p) => p.id === req.params.id);
  if (!item) return res.status(404).json({ error: "Not found" });
  res.json(item);
});

// CREATE (admin only)
app.post("/api/products", requireLogin, (req, res) => {
  const products = readProducts();

  const { id, title, price, image, category } = req.body;
  if (!id || !title || price == null || !image || !category) {
    return res.status(400).json({ error: "Missing fields" });
  }

  if (products.some((p) => p.id === id)) {
    return res.status(409).json({ error: "ID already exists" });
  }

  const newItem = { id, title, price: Number(price), image, category };
  products.push(newItem);
  writeProducts(products);

  res.status(201).json(newItem);
});

// UPDATE (admin only)
app.put("/api/products/:id", requireLogin, (req, res) => {
  const products = readProducts();
  const idx = products.findIndex((p) => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Not found" });

  const updated = { ...products[idx], ...req.body };
  if (updated.price != null) updated.price = Number(updated.price);

  products[idx] = updated;
  writeProducts(products);

  res.json(updated);
});

// DELETE (admin only)
app.delete("/api/products/:id", requireLogin, (req, res) => {
  const products = readProducts();
  const idx = products.findIndex((p) => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Not found" });

  const removed = products.splice(idx, 1)[0];
  writeProducts(products);

  res.json({ ok: true, removed });
});

/* =========================
   PAGES (avoid Cannot GET)
========================= */
app.get("/", (req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));
app.get("/index1", (req, res) => res.sendFile(path.join(__dirname, "public", "index1.html")));
app.get("/store", (req, res) => res.sendFile(path.join(__dirname, "public", "store.html")));

app.listen(PORT, () => console.log(`✅ Server running: http://localhost:${PORT}`));
