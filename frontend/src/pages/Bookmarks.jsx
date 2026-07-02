import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiBookmark, FiTrash2 } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useBookmarks } from '../context/BookmarkContext';
import { useAuth } from '../context/AuthContext';
import { formatDistance } from '../utils/dateUtils';

export default function Bookmarks() {
  const { user } = useAuth();
  const { bookmarks, toggleBookmark } = useBookmarks();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="text-center py-20">
        <div className="text-5xl mb-4">🔖</div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Sign in to see bookmarks</h2>
        <p className="text-gray-500 mb-6">Save articles to read them later</p>
        <Link to="/login" className="btn-primary">Sign In</Link>
      </div>
    );
  }

  if (bookmarks.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="text-5xl mb-4">📭</div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No bookmarks yet</h2>
        <p className="text-gray-500 mb-6">Save articles by clicking the bookmark icon</p>
        <Link to="/" className="btn-primary">Browse News</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-black text-gray-900 dark:text-white flex items-center gap-2">
          <FiBookmark className="text-primary-600" /> Bookmarks
        </h1>
        <span className="text-sm text-gray-500 dark:text-gray-400">{bookmarks.length} saved</span>
      </div>

      <div className="space-y-3">
        {bookmarks.map((bookmark, i) => (
          <motion.div
            key={bookmark._id || i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="card flex gap-4 p-4 group"
          >
            {bookmark.urlToImage && (
              <img
                src={bookmark.urlToImage}
                alt={bookmark.title}
                className="w-24 h-20 object-cover rounded-lg flex-shrink-0 cursor-pointer"
                onClick={() => navigate('/article', { state: { article: bookmark, category: bookmark.category } })}
                onError={e => e.target.style.display = 'none'}
              />
            )}
            <div className="flex-1 min-w-0">
              <h3
                className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base line-clamp-2 cursor-pointer hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                onClick={() => navigate('/article', { state: { article: bookmark, category: bookmark.category } })}
              >
                {bookmark.title}
              </h3>
              {bookmark.description && (
                <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1 mt-1">
                  {bookmark.description}
                </p>
              )}
              <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                <span>{bookmark.source}</span>
                <span>{formatDistance(bookmark.savedDate)}</span>
                {bookmark.category && (
                  <span className="px-2 py-0.5 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-full capitalize">
                    {bookmark.category}
                  </span>
                )}
              </div>
            </div>
            <button
              onClick={() => toggleBookmark({ url: bookmark.articleId, ...bookmark })}
              className="flex-shrink-0 p-2 text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors self-start"
              title="Remove bookmark"
            >
              <FiTrash2 className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
