import express, { Request, Response } from "express";
import AppDataSource from "../data-source";
import { Product } from "../entity/Product";
import multer from "multer";
import path from "path";

const router = express.Router();

// Configure Multer for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Save uploaded images to public/images
    cb(null, "./public/images");
  },
  filename: (req, file, cb) => {
    // Use a unique filename to prevent overwriting
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({ storage: storage });

// Get all products
router.get("/", async (req: Request, res: Response) => {
  try {
    const productRepository = AppDataSource.getRepository(Product);
    const products = await productRepository.find();

    res.render("index", { products });
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).send("Error loading products");
  }
});

// Get products by category
router.get(
  "/api/products/category/:category",
  async (req: Request, res: Response) => {
    try {
      const productRepository = AppDataSource.getRepository(Product);
      const products = await productRepository.find({
        where: { category: req.params.category },
      });

      res.json(products);
    } catch (error) {
      console.error("Error fetching products by category:", error);
      res.status(500).json({ error: "Error loading products" });
    }
  }
);

// Get single product
router.get("/api/products/:id", async (req: Request, res: Response) => {
  try {
    const productRepository = AppDataSource.getRepository(Product);
    const product = await productRepository.findOne({
      where: { id: parseInt(req.params.id) },
    });

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    console.error("Error fetching product:", error);
    res.status(500).json({ error: "Error loading product" });
  }
});

// Search products
router.get(
  "/api/products/search/:query",
  async (req: Request, res: Response) => {
    try {
      const productRepository = AppDataSource.getRepository(Product);
      const products = await productRepository
        .createQueryBuilder("product")
        .where(
          "product.name LIKE :query OR product.category LIKE :query OR product.description LIKE :query",
          {
            query: `%${req.params.query}%`,
          }
        )
        .getMany();

      res.json(products);
    } catch (error) {
      console.error("Error searching products:", error);
      res.status(500).json({ error: "Error searching products" });
    }
  }
);

// Admin Route - Display Form
router.get("/admin", (req: Request, res: Response) => {
  res.render("admin");
});

// Admin Route - Handle Form Submission
router.post(
  "/admin/add-product",
  upload.single("image"),
  async (req: Request, res: Response) => {
    try {
      const { name, price, category, badge, description } = req.body;

      if (!req.file) {
        return res.render("admin", {
          error: "Please upload an image.",
        });
      }

      // Construct image path relative to public folder (e.g. /images/filename.jpg)
      const imagePath = "/images/" + req.file.filename;

      const productRepository = AppDataSource.getRepository(Product);
      const newProduct = productRepository.create({
        name,
        price: parseFloat(price),
        image: imagePath,
        category,
        badge: badge || null,
        description,
      });

      await productRepository.save(newProduct);

      res.render("admin", { message: "Product added successfully!" });
    } catch (error) {
      console.error("Error adding product:", error);
      res.render("admin", {
        error: "Failed to add product. Please try again.",
      });
    }
  }
);

// Delete product
router.post("/admin/delete-product", async (req: Request, res: Response) => {
  try {
    const { id } = req.body;
    const productRepository = AppDataSource.getRepository(Product);
    await productRepository.delete(id);
    res.render("admin", { message: "Product deleted successfully!" });
  } catch (error) {
    console.error("Error deleting product:", error);
    res.render("admin", { error: "Failed to delete product." });
  }
});

export default router;
