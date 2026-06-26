const express = require("express");

const router = express.Router();

// In-memory products list. Data resets when the server restarts.
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 2499,
    category: "Electronics",
    image: "https://placehold.co/600x400/111827/60a5fa?text=Headphones",
    description: "Comfortable wireless headphones with rich sound and long battery life."
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 3499,
    category: "Electronics",
    image: "https://placehold.co/600x400/111827/60a5fa?text=Smart+Watch",
    description: "Track fitness, notifications, and daily activity with a stylish watch."
  },
  {
    id: 3,
    name: "Laptop Backpack",
    price: 1199,
    category: "Accessories",
    image: "https://placehold.co/600x400/111827/60a5fa?text=Backpack",
    description: "Durable backpack with padded laptop space and multiple pockets."
  },
  {
    id: 4,
    name: "Bluetooth Speaker",
    price: 1799,
    category: "Electronics",
    image: "https://placehold.co/600x400/111827/60a5fa?text=Speaker",
    description: "Portable speaker with clear audio for music, movies, and calls."
  },
  {
    id: 5,
    name: "Running Shoes",
    price: 2999,
    category: "Fashion",
    image: "https://placehold.co/600x400/111827/60a5fa?text=Shoes",
    description: "Lightweight running shoes designed for comfort and everyday use."
  },
  {
    id: 6,
    name: "Cotton T-Shirt",
    price: 699,
    category: "Fashion",
    image: "https://placehold.co/600x400/111827/60a5fa?text=T-Shirt",
    description: "Soft cotton t-shirt with a clean fit and breathable fabric."
  },
  {
    id: 7,
    name: "Desk Lamp",
    price: 899,
    category: "Home",
    image: "https://placehold.co/600x400/111827/60a5fa?text=Desk+Lamp",
    description: "Modern LED desk lamp with adjustable brightness for study sessions."
  },
  {
    id: 8,
    name: "Water Bottle",
    price: 499,
    category: "Lifestyle",
    image: "https://placehold.co/600x400/111827/60a5fa?text=Bottle",
    description: "Reusable stainless steel bottle that keeps drinks fresh for hours."
  }
];

router.get("/", (req, res) => {
  res.json(products);
});

router.get("/:id", (req, res) => {
  const productId = Number(req.params.id);
  const product = products.find((item) => item.id === productId);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  return res.json(product);
});

module.exports = router;
