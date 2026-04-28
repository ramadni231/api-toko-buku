const express = require("express");
const router = express.Router();

console.log("Route kategori aktif");

// data sementara (dummy)
let categories = [
  { id: 1, name: "Novel" },
  { id: 2, name: "Komik" }
];

// GET semua kategori
router.get("/", (req, res) => {
  res.json(categories);
});

// POST tambah kategori
router.post("/", (req, res) => {
  const { name } = req.body;

  const newCategory = {
    id: categories.length + 1,
    name
  };

  categories.push(newCategory);

  res.json(newCategory);
});

// UPDATE kategori
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { name } = req.body;

  categories = categories.map(cat =>
    cat.id === id ? { ...cat, name } : cat
  );

  res.send("Kategori berhasil diupdate");
});

// DELETE kategori
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);

  categories = categories.filter(cat => cat.id !== id);

  res.send("Kategori berhasil dihapus");
});


module.exports = router;
