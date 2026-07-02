const express = require('express');
const { fetchNews, searchNews, categoryMap } = require('../services/newsService');
const { optionalAuth } = require('../middleware/auth');
const User = require('../models/User');
const router = express.Router();

// GET /api/news/latest
router.get('/latest', async (req, res) => {
  try {
    const { country = 'in', language = 'en', page = 1 } = req.query;
    const data = await fetchNews({ country, language, page: parseInt(page), pageSize: 20 });
    res.json({ success: true, ...data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/news/breaking
router.get('/breaking', async (req, res) => {
  try {
    const data = await fetchNews({ country: 'in', pageSize: 5, page: 1 });
    res.json({ success: true, articles: data.articles.slice(0, 5) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/news/trending
router.get('/trending', async (req, res) => {
  try {
    const data = await fetchNews({ country: 'in', pageSize: 10 });
    res.json({ success: true, articles: data.articles });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/news/category/:category
router.get('/category/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const { country = 'in', language = 'en', page = 1 } = req.query;
    const mappedCategory = categoryMap[category.toLowerCase()] || 'general';

    const data = await fetchNews({
      category: mappedCategory,
      country,
      language,
      page: parseInt(page),
      pageSize: 20
    });
    res.json({ success: true, category, ...data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/news/search?q=keyword
router.get('/search', async (req, res) => {
  try {
    const { q, country, language = 'en', from, to, page = 1 } = req.query;
    if (!q || q.trim().length < 2) {
      return res.status(400).json({ error: 'Search query must be at least 2 characters' });
    }

    const params = { q: q.trim(), language, page: parseInt(page), pageSize: 20 };
    if (from) params.from = from;
    if (to) params.to = to;

    const data = await searchNews(params);
    res.json({ success: true, query: q, ...data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/news/read-history  (track reading history for recommendations)
router.post('/read-history', optionalAuth, async (req, res) => {
  try {
    if (!req.user) return res.json({ success: false });
    const { articleId, title, category } = req.body;

    await User.findByIdAndUpdate(req.user._id, {
      $push: {
        readHistory: {
          $each: [{ articleId, title, category, readAt: new Date() }],
          $slice: -50  // Keep last 50 articles
        }
      }
    });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/news/recommendations
router.get('/recommendations', optionalAuth, async (req, res) => {
  try {
    let category = 'general';
    if (req.user) {
      const user = await User.findById(req.user._id);
      const history = user.readHistory || [];
      if (history.length > 0) {
        // Find most read category
        const freq = {};
        history.forEach(h => { if (h.category) freq[h.category] = (freq[h.category] || 0) + 1; });
        category = Object.keys(freq).sort((a, b) => freq[b] - freq[a])[0] || 'general';
      }
    }
    const mappedCategory = categoryMap[category] || 'general';
    const data = await fetchNews({ category: mappedCategory, country: 'in', pageSize: 10 });
    res.json({ success: true, category, articles: data.articles });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
