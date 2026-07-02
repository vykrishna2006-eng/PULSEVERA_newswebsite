const mongoose = require('mongoose');

const bookmarkSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  articleId: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: String,
  url: String,
  urlToImage: String,
  source: String,
  author: String,
  publishedAt: String,
  category: String,
  savedDate: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

// Prevent duplicate bookmarks per user
bookmarkSchema.index({ userId: 1, articleId: 1 }, { unique: true });

module.exports = mongoose.model('Bookmark', bookmarkSchema);
