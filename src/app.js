// src/app.js
const express = require("express");
const { getFeatured, searchByTitle } = require("./catalogData");

const app = express();

// middleware para JSON (por si luego quieres POST)
app.use(express.json());

// endpoint de salud
app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "streamhive-catalog" });
});

// contenidos destacados
app.get("/catalog/featured", (req, res) => {
  const limit = parseInt(req.query.limit || "10", 10);
  const items = getFeatured(limit);
  res.json({ count: items.length, items });
});

// busqueda por titulo
app.get("/catalog/search", (req, res) => {
  const q = req.query.q;
  if (!q) {
    return res.status(400).json({ error: "Parametro q es requerido" });
  }
  const results = searchByTitle(q);
  res.json({ count: results.length, items: results });
});

module.exports = app;
