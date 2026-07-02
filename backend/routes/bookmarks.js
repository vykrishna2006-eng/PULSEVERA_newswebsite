const express = require('express');
const Bookmark = require('../models/Bookmark');
const { protect } = require('../middleware/auth');
const router = express.Router();

// GET /api/bookmarks
router.get('/', protect, async (req, res) => {
  try {
    const bookmarks = await Bookmark.find({ userId: req.user._id }).sort({ savedDate: -1 });
    res.json({ success: true, bookmarks });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/bookmarks
router.post('/', protect, async (req, res) => {
  try {
    const { articleId, title, description, url, urlToImage, source, author, publishedAt, category } = req.body;

    if (!articleId || !title) {
      return res.status(400).json({ error: 'Article ID and title are required' });
    }

    const existing = await Bookmark.findOne({ userId: req.user._id, articleId });
    if (existing) {
      return res.status(409).json({ error: 'Article already bookmarked' });
    }

    const bookmark = await Bookmark.create({
      userId: req.user._id,
      articleId, title, description, url, urlToImage, source, author, publishedAt, category
    });

    res.status(201).json({ success: true, bookmark });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: 'Already bookmarked' });
    }
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/bookmarks/:articleId
router.delete('/:articleId', protect, async (req, res) => {
  try {
    const result = await Bookmark.findOneAndDelete({
      userId: req.user._id,
      articleId: req.params.articleId
    });

    if (!result) {
      return res.status(404).json({ error: 'Bookmark not found' });
    }

    res.json({ success: true, message: 'Bookmark removed' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/bookmarks/check/:articleId
router.get('/check/:articleId', protect, async (req, res) => {
  try {
    const bookmark = await Bookmark.findOne({
      userId: req.user._id,
      articleId: req.params.articleId
    });
    res.json({ success: true, isBookmarked: !!bookmark });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
