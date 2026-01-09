const express = require("express");
const router = express.Router();
const db = require("../database");

// Get all categories
router.get("/", (req, res) => {
  try {
    const categories = db.prepare("SELECT * FROM categories").all();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create category
router.post("/", (req, res) => {
  const { name, description } = req.body;
  try {
    const info = db
      .prepare("INSERT INTO categories (name, description) VALUES (?, ?)")
      .run(name, description);
    res.json({ id: info.lastInsertRowid, name, description });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update category
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { name, description } = req.body;
  try {
    db.prepare(
      "UPDATE categories SET name = ?, description = ? WHERE id = ?"
    ).run(name, description, id);
    res.json({ id, name, description });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete category
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  try {
    db.prepare("DELETE FROM categories WHERE id = ?").run(id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
