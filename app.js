console.log("App mulai...");

const express = require("express");
const app = express();

app.use(express.json());

// import route kategori
const categoryRoutes = require("./routes/categoryRoutes");

// gunakan route
app.use("/api/categories", categoryRoutes);

app.get("/", (req, res) => {
  res.send("API Toko Buku Berjalan!");
});

app.listen(3000, () => {
  console.log("Server jalan di http://localhost:3000");
});
