const express = require("express");
const router = express.Router();
const db = require("../database");

// Get all products with join
router.get("/", (req, res) => {
  try {
    const products = db
      .prepare(
        `
            SELECT p.*, c.name as category_name, s.name as supplier_name 
            FROM products p
            LEFT JOIN categories c ON p.category_id = c.id
            LEFT JOIN suppliers s ON p.supplier_id = s.id
        `
      )
      .all();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create product
router.post("/", (req, res) => {
  const { name, price, stock, category_id, supplier_id } = req.body;
  try {
    const info = db
      .prepare(
        "INSERT INTO products (name, price, stock, category_id, supplier_id) VALUES (?, ?, ?, ?, ?)"
      )
      .run(name, price, stock, category_id, supplier_id);
    res.json({
      id: info.lastInsertRowid,
      name,
      price,
      stock,
      category_id,
      supplier_id,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update product
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { name, price, stock, category_id, supplier_id } = req.body;
  try {
    db.prepare(
      "UPDATE products SET name = ?, price = ?, stock = ?, category_id = ?, supplier_id = ? WHERE id = ?"
    ).run(name, price, stock, category_id, supplier_id, id);
    res.json({ id, name, price, stock, category_id, supplier_id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete product
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  try {
    db.prepare("DELETE FROM products WHERE id = ?").run(id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
