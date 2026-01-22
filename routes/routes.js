const express = require("express");
const router = express.Router();

// Import TypeORM data source and Product entity
const AppDataSource = require("../dist/data-source"); // compiled location
const Product = require("../dist/entity/Product");

// Home route – render index.ejs with products data
router.get("/", async (req, res) => {
  try {
    const productRepo = AppDataSource.getRepository(Product);
    const products = await productRepo.find();
    res.render("index", { products });
  } catch (err) {
    console.error("Error fetching products:", err);
    res.render("index", { products: [] });
  }
});

// API endpoint to get products as JSON (optional for client‑side fetch)
router.get("/api/products", async (req, res) => {
  try {
    const productRepo = AppDataSource.getRepository(Product);
    const products = await productRepo.find();
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to load products" });
  }
});

// Admin Route - Display Form
router.get("/admin", (req, res) => {
  res.render("admin");
});

// Admin Route - Handle Form Submission
router.post("/admin/add-product", async (req, res) => {
  try {
    const { name, price, image, category, badge, description } = req.body;

    // Normalize image path for consistency with seed data
    // If it's just a filename, prepend /images/
    let imagePath = image;
    if (image && !image.startsWith("http") && !image.startsWith("/")) {
      imagePath = "/images/" + image;
    }

    const productRepo = AppDataSource.getRepository(Product);
    const newProduct = productRepo.create({
      name,
      price: parseFloat(price),
      image: imagePath,
      category,
      badge: badge || null,
      description,
    });

    await productRepo.save(newProduct);

    res.render("admin", { message: "Product added successfully!" });
  } catch (err) {
    console.error("Error adding product:", err);
    res.render("admin", { error: "Failed to add product. Please try again." });
  }
});

module.exports = router;
