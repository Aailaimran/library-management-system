const express = require("express");
const {
  getAllBooks,
  createBook,
  updateBook,
  deleteBook,
  borrowBook,
  returnBook
} = require("../controllers/bookController");
const requireAdminAuth = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getAllBooks);
router.post("/", requireAdminAuth, createBook);
router.put("/:id", requireAdminAuth, updateBook);
router.delete("/:id", requireAdminAuth, deleteBook);
router.post("/:id/borrow", borrowBook);
router.post("/:id/return", returnBook);

module.exports = router;
