const express = require("express");
const router = express.Router();
const db = require("../database");

// Get all suppliers
router.get("/", (req, res) => {
  try {
    const suppliers = db.prepare("SELECT * FROM suppliers").all();
    res.json(suppliers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create supplier
router.post("/", (req, res) => {
  const { name, contact, email } = req.body;
  try {
    const info = db
      .prepare("INSERT INTO suppliers (name, contact, email) VALUES (?, ?, ?)")
      .run(name, contact, email);
    res.json({ id: info.lastInsertRowid, name, contact, email });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update supplier
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { name, contact, email } = req.body;
  try {
    db.prepare(
      "UPDATE suppliers SET name = ?, contact = ?, email = ? WHERE id = ?"
    ).run(name, contact, email, id);
    res.json({ id, name, contact, email });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete supplier
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  try {
    db.prepare("DELETE FROM suppliers WHERE id = ?").run(id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
