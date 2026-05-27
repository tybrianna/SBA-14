const express = require("express");

const Bookmark = require("../models/Bookmark");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

//
// CREATE
//
router.post("/", authMiddleware, async (req, res) => {
  try {
    const bookmark = await Bookmark.create({
      ...req.body,
      user: req.user.id,
    });

    res.status(201).json(bookmark);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

//
// GET ALL
//
router.get("/", authMiddleware, async (req, res) => {
  try {
    const bookmarks = await Bookmark.find({
      user: req.user.id,
    });

    res.json(bookmarks);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

//
// GET ONE
//
router.get("/:id", authMiddleware, async (req, res) => {
  try {
    const bookmark = await Bookmark.findById(
      req.params.id
    );

    if (!bookmark) {
      return res.status(404).json({
        message: "Bookmark not found",
      });
    }

    if (bookmark.user.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Unauthorized",
      });
    }

    res.json(bookmark);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

//
// UPDATE
//
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const bookmark = await Bookmark.findById(
      req.params.id
    );

    if (!bookmark) {
      return res.status(404).json({
        message: "Bookmark not found",
      });
    }

    if (bookmark.user.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Unauthorized",
      });
    }

    const updatedBookmark =
      await Bookmark.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    res.json(updatedBookmark);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

//
// DELETE
//
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const bookmark = await Bookmark.findById(
      req.params.id
    );

    if (!bookmark) {
      return res.status(404).json({
        message: "Bookmark not found",
      });
    }

    if (bookmark.user.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Unauthorized",
      });
    }

    await bookmark.deleteOne();

    res.json({
      message: "Bookmark deleted",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

module.exports = router;