"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const data_source_1 = __importDefault(require("../data-source"));
const Product_1 = require("../entity/Product");
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const router = express_1.default.Router();
// Configure Multer for image uploads
const storage = multer_1.default.diskStorage({
    destination: (req, file, cb) => {
        // Save uploaded images to public/images
        cb(null, "./public/images");
    },
    filename: (req, file, cb) => {
        // Use a unique filename to prevent overwriting
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
        cb(null, uniqueSuffix + path_1.default.extname(file.originalname));
    },
});
const upload = (0, multer_1.default)({ storage: storage });
// Get all products
router.get("/", async (req, res) => {
    try {
        const productRepository = data_source_1.default.getRepository(Product_1.Product);
        const products = await productRepository.find();
        res.render("index", { products });
    }
    catch (error) {
        console.error("Error fetching products:", error);
        res.status(500).send("Error loading products");
    }
});
// Get products by category
router.get("/api/products/category/:category", async (req, res) => {
    try {
        const productRepository = data_source_1.default.getRepository(Product_1.Product);
        const products = await productRepository.find({
            where: { category: req.params.category },
        });
        res.json(products);
    }
    catch (error) {
        console.error("Error fetching products by category:", error);
        res.status(500).json({ error: "Error loading products" });
    }
});
// Get single product
router.get("/api/products/:id", async (req, res) => {
    try {
        const productRepository = data_source_1.default.getRepository(Product_1.Product);
        const product = await productRepository.findOne({
            where: { id: parseInt(req.params.id) },
        });
        if (!product) {
            return res.status(404).json({ error: "Product not found" });
        }
        res.json(product);
    }
    catch (error) {
        console.error("Error fetching product:", error);
        res.status(500).json({ error: "Error loading product" });
    }
});
// Search products
router.get("/api/products/search/:query", async (req, res) => {
    try {
        const productRepository = data_source_1.default.getRepository(Product_1.Product);
        const products = await productRepository
            .createQueryBuilder("product")
            .where("product.name LIKE :query OR product.category LIKE :query OR product.description LIKE :query", {
            query: `%${req.params.query}%`,
        })
            .getMany();
        res.json(products);
    }
    catch (error) {
        console.error("Error searching products:", error);
        res.status(500).json({ error: "Error searching products" });
    }
});
// Admin Route - Display Form
router.get("/admin", (req, res) => {
    res.render("admin");
});
// Admin Route - Handle Form Submission
router.post("/admin/add-product", upload.single("image"), async (req, res) => {
    try {
        const { name, price, category, badge, description } = req.body;
        if (!req.file) {
            return res.render("admin", {
                error: "Please upload an image.",
            });
        }
        // Construct image path relative to public folder (e.g. /images/filename.jpg)
        const imagePath = "/images/" + req.file.filename;
        const productRepository = data_source_1.default.getRepository(Product_1.Product);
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
    }
    catch (error) {
        console.error("Error adding product:", error);
        res.render("admin", {
            error: "Failed to add product. Please try again.",
        });
    }
});
// Delete product
router.post("/admin/delete-product", async (req, res) => {
    try {
        const { id } = req.body;
        const productRepository = data_source_1.default.getRepository(Product_1.Product);
        await productRepository.delete(id);
        res.render("admin", { message: "Product deleted successfully!" });
    }
    catch (error) {
        console.error("Error deleting product:", error);
        res.render("admin", { error: "Failed to delete product." });
    }
});
exports.default = router;
