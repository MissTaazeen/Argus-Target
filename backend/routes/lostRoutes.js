const express = require("express");
const router = express.Router();

const lostItems = require("../data/lostData");

/* ✅ POST: Submit Lost Item */
router.post("/", (req, res) => {
  const { itemName, category, location, description, fullName, phone } =
    req.body;

  // Basic validation
  if (!itemName || !location) {
    return res.status(400).json({
      error: "Item Name and Location are required",
    });
  }

  // Create Lost Item Object
  const newLostItem = {
    id: "LF-" + Math.floor(1000 + Math.random() * 9000),
    itemName,
    category,
    location,
    description,
    fullName,
    phone,
    status: "Lost",
    createdAt: new Date(),
  };

  lostItems.push(newLostItem);

  res.status(201).json({
    message: "Lost Item Submitted Successfully",
    data: newLostItem,
  });
});

/* ✅ GET: View All Lost Items */
router.get("/", (req, res) => {
  res.json(lostItems);
});

module.exports = router;
