const express = require("express");
const router = express.Router();
const Book = require("../models/Book");
router.get("/", async (req, res) => {

  const { author, genre, page = 1, limit = 5 } = req.query;

  let filter = {};

  if (author) filter.author = author;
  if (genre) filter.genre = genre;

  const books = await Book.find(filter)
    .skip((page - 1) * limit)
    .limit(Number(limit));

  res.status(200).json(books);
});
router.get("/:id", async (req, res) => {

  const book = await Book.findById(req.params.id);

  if (!book) {
    return res.status(404).json({
      message: "Book not found"
    });
  }

  res.status(200).json(book);
});
router.post("/", async (req, res) => {

  const { title, author, price } = req.body;

  if (!title || !author || !price) {
    return res.status(400).json({
      message: "Required fields missing"
    });
  }

  const book = new Book(req.body);

  await book.save();

  res.status(201).json(book);
});
router.put("/:id", async (req, res) => {

  const book = await Book.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  if (!book) {
    return res.status(404).json({
      message: "Book not found"
    });
  }

  res.status(200).json(book);
});
router.delete("/:id", async (req, res) => {

  const book = await Book.findByIdAndDelete(req.params.id);

  if (!book) {
    return res.status(404).json({
      message: "Book not found"
    });
  }

  res.status(200).json({
    message: "Book deleted"
  });
});
module.exports = router;
