const express = require("express");
const router = express.Router();

const cartController = require("../controllers/cartController");
const authMiddleware = require("../middleware/authMiddleware");

router.use(authMiddleware);

router.get("/:userId", cartController.getCart);

router.post("/:userId/items/:isbn", cartController.addToCart);

router.delete("/:userId/items/:isbn", cartController.removeFromCart);

router.post("/:userId/checkout", cartController.checkout);

module.exports = router;
