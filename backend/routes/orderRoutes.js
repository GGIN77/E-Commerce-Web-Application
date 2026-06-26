const express = require("express");

const router = express.Router();

// Orders are stored in memory for this beginner-friendly assignment.
const orders = [];

router.post("/", (req, res) => {
  const { items, subtotal } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ message: "Cart is empty" });
  }

  const newOrder = {
    id: orders.length + 1,
    items,
    subtotal,
    createdAt: new Date().toISOString()
  };

  orders.push(newOrder);

  return res.status(201).json({
    message: "Order Placed Successfully!",
    order: newOrder
  });
});

router.get("/", (req, res) => {
  res.json(orders);
});

module.exports = router;
