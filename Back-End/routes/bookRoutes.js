const express = require("express");
const router = express.Router();

const bookController = require("../controllers/bookController");
const authMiddleware = require("../middleware/authMiddleware");

function adminOnly(req, res, next) {
    if (req.user.role !== "Admin") {
        return res.status(403).json({
            message: "Only Admins can manage books."
        });
    }

    next();
}

router.get("/publishers", bookController.getPublishers);
router.get("/", bookController.searchBooks);

router.post("/", authMiddleware, adminOnly, bookController.addBook);
router.put("/:isbn", authMiddleware, adminOnly, bookController.updateBook);

module.exports = router;
