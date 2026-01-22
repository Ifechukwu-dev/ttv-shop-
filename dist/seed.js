"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const data_source_1 = __importDefault(require("./data-source"));
const Product_1 = require("./entity/Product");
const products = [
    {
        name: "Zttw Fragment Denim Top",
        price: 640000,
        image: "/images/IMG_1827.PNG",
        category: "jackets",
        description: "Premium fragment denim top with unique design details. Handcrafted streetwear piece featuring distressed elements and exclusive patches.",
        badge: "New",
    },
    {
        name: "Zttw Fragment Denim Pants",
        price: 640000,
        image: "/images/IMG_1888.PNG",
        category: "denim",
        description: "Matching fragment denim pants. Part of our exclusive collection with reinforced stitching and vintage wash finish.",
        badge: "New",
    },
    {
        name: "zttw Crochet Top",
        price: 320000,
        image: "/images/IMG_2035.PNG",
        category: "shirts",
        description: "Handmade crochet top with intricate patterns. Lightweight and breathable, perfect for layering or standalone wear.",
        badge: null,
    },
    {
        name: "zttw Crochet shorts",
        price: 240000,
        image: "/images/IMG_2208.PNG",
        category: "shorts",
        description: "Matching crochet shorts. Perfect for summer with elastic waistband and unique handcrafted pattern.",
        badge: null,
    },
    {
        name: "zttw Dragon Denim Top",
        price: 640000,
        image: "/images/IMG_2246.PNG",
        category: "jackets",
        description: "Bold dragon embroidered denim top. Statement piece featuring intricate Asian-inspired dragon artwork on premium denim.",
        badge: "Popular",
    },
    {
        name: "zttw Dragon Denim pants",
        price: 640000,
        image: "/images/IMG_2278.PNG",
        category: "denim",
        description: "Dragon embroidered denim pants to complete the set. Featuring matching dragon motif and comfortable straight-leg fit.",
        badge: "Popular",
    },
    {
        name: "zttw biker Jacket",
        price: 960000,
        image: "/images/IMG_2362.PNG",
        category: "jackets",
        description: "Premium leather biker jacket with metal hardware. Classic motorcycle style with asymmetric zipper and belt details.",
        badge: "Premium",
    },
    {
        name: "Hero Armless Tee - White",
        price: 240000,
        image: "/images/IMG_2489.PNG",
        category: "tshirts",
        description: "Classic armless tee in white. Essential wardrobe piece made from premium cotton blend with relaxed fit.",
        badge: null,
    },
    {
        name: "Hero Armless tee-Black",
        price: 240000,
        image: "/images/IMG_2606.JPG",
        category: "tshirts",
        description: "Classic armless tee in black. Timeless essential crafted from soft, durable fabric with modern cut.",
        badge: null,
    },
    {
        name: "Zttw varsity Jacket - white",
        price: 720000,
        image: "/images/IMG_3279.PNG",
        category: "jackets",
        description: "Premium varsity jacket in white. Collegiate style with ribbed cuffs, snap buttons, and contrast sleeves.",
        badge: null,
    },
    {
        name: "Zttw Varsity tracksuit - black",
        price: 720000,
        image: "/images/22.jpeg",
        category: "sweatshirts",
        description: "Complete varsity tracksuit in black. Premium comfort with athletic fit, featuring zip-up jacket and tapered pants.",
        badge: null,
    },
    {
        name: "Zttw pipping tracksuit - Top",
        price: 480000,
        image: "/images/23.jpeg",
        category: "sweatshirts",
        description: "Tracksuit top with contrasting piping details. Modern sportwear with zip closure and premium fabric blend.",
        badge: null,
    },
    {
        name: "Zttw pipping tracksuit - pants",
        price: 320000,
        image: "/images/24.jpeg",
        category: "sweatshirts",
        description: "Matching tracksuit pants with piping details. Comfortable elastic waist with adjustable drawstring and side pockets.",
        badge: null,
    },
    {
        name: "Zttw wax denim pants - brown",
        price: 400000,
        image: "/images/25.jpeg",
        category: "denim",
        description: "Waxed denim pants in brown. Water-resistant finish with classic five-pocket design and durable construction.",
        badge: null,
    },
    {
        name: "Zttw Exclusive - Item 4892",
        price: 550000,
        image: "/images/IMG_4892.PNG",
        category: "jackets",
        description: "Exclusive new arrival. High-quality material with unique design elements.",
        badge: "New",
    },
    {
        name: "Zttw Exclusive - Item 4891",
        price: 520000,
        image: "/images/IMG_4891.PNG",
        category: "jackets",
        description: "Exclusive new arrival. High-quality material with unique design elements.",
        badge: "New",
    },
];
data_source_1.default.initialize()
    .then(async () => {
    console.log("Data Source has been initialized!");
    const productRepository = data_source_1.default.getRepository(Product_1.Product);
    // Clear existing products
    await productRepository.clear();
    console.log("Cleared existing products");
    // Insert new products
    for (const productData of products) {
        const product = productRepository.create(productData);
        await productRepository.save(product);
        console.log(`Added: ${product.name}`);
    }
    console.log("Database seeded successfully!");
    process.exit(0);
})
    .catch((error) => {
    console.error("Error during Data Source initialization:", error);
    process.exit(1);
});
