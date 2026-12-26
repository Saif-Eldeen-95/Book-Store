const express = require("express");
const router = express.Router();

const reportController = require("../controllers/reportController");
const authMiddleware = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminOnly");

router.use(authMiddleware, adminOnly);

router.get("/sales", reportController.getSales);
router.get("/top-customers", reportController.getTopCustomers);
router.get("/top-books", reportController.getTopBooks);
router.get("/times-ordered/:isbn", reportController.getTimesOrdered);

module.exports = router;