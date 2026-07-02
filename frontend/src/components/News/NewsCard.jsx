import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiBookmark, FiClock, FiExternalLink } from 'react-icons/fi';
import { BsBookmarkFill } from 'react-icons/bs';
import { motion } from 'framer-motion';
import { useBookmarks } from '../../context/BookmarkContext';
import { formatDistance } from '../../utils/dateUtils';
import { getCategoryColor } from '../../utils/categoryUtils';

export default function NewsCard({ article, category, layout = 'grid' }) {
  const navigate = useNavigate();
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const bookmarked = isBookmarked(article.url);

  const handleClick = () => {
    navigate('/article', { state: { article, category } });
  };

  const handleBookmark = (e) => {
    e.stopPropagation();
    toggleBookmark({ ...article, category });
  };

  const { bg, text } = getCategoryColor(category);

  if (layout === 'list') {
    return (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="card flex gap-4 p-4 cursor-pointer group"
        onClick={handleClick}
      >
        {article.urlToImage && (
          <img
            src={article.urlToImage}
            alt={article.title}
            className="w-24 h-20 sm:w-32 sm:h-24 object-cover rounded-lg flex-shrink-0"
            onError={e => e.target.style.display = 'none'}
          />
        )}
        <div className="flex-1 min-w-0">
          {category && (
            <span className={`category-badge ${bg} ${text} mb-1`}>{category}</span>
          )}
          <h3 className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
            {article.title}
          </h3>
          <div className="flex items-center gap-3 mt-2 text-xs text-gray-500 dark:text-gray-400">
            <span>{article.source?.name}</span>
            <span className="flex items-center gap-1">
              <FiClock className="w-3 h-3" />
              {formatDistance(article.publishedAt)}
            </span>
          </div>
        </div>
        <button onClick={handleBookmark} className="flex-shrink-0 p-1.5 hover:text-primary-600 transition-colors self-start">
          {bookmarked
            ? <BsBookmarkFill className="w-4 h-4 text-primary-600" />
            : <FiBookmark className="w-4 h-4 text-gray-400" />}
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card cursor-pointer group flex flex-col h-full"
      onClick={handleClick}
    >
      <div className="relative overflow-hidden">
        {article.urlToImage ? (
          <img
            src={article.urlToImage}
            alt={article.title}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            onError={e => { e.target.onerror = null; e.target.src = `https://picsum.photos/400/250?random=${Math.floor(Math.random()*100)}`; }}
          />
        ) : (
          <div className="w-full h-48 bg-gradient-to-br from-primary-100 to-primary-200 dark:from-gray-800 dark:to-gray-700 flex items-center justify-center">
            <span className="text-4xl">{getCategoryEmoji(category)}</span>
          </div>
        )}
        {category && (
          <span className={`absolute top-3 left-3 category-badge ${bg} ${text} shadow-sm`}>{category}</span>
        )}
        <button
          onClick={handleBookmark}
          className="absolute top-3 right-3 p-2 bg-white/90 dark:bg-black/70 rounded-full hover:bg-white dark:hover:bg-black transition-all shadow"
        >
          {bookmarked
            ? <BsBookmarkFill className="w-4 h-4 text-primary-600" />
            : <FiBookmark className="w-4 h-4 text-gray-600 dark:text-gray-300" />}
        </button>
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors mb-2">
          {article.title}
        </h3>
        {article.description && (
          <p className="text-gray-500 dark:text-gray-400 text-xs line-clamp-2 mb-3 flex-1">
            {article.description}
          </p>
        )}
        <div className="flex items-center justify-between text-xs text-gray-400 dark:text-gray-500 mt-auto">
          <span className="font-medium truncate max-w-[120px]">{article.source?.name}</span>
          <span className="flex items-center gap-1">
            <FiClock className="w-3 h-3" />
            {formatDistance(article.publishedAt)}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

function getCategoryEmoji(category) {
  const map = {
    sports: '🏏', politics: '🏛', business: '💼', technology: '💻',
    entertainment: '🎬', world: '🌍', health: '🏥', science: '🔬',
    automobile: '🚗', education: '🎓', general: '📰'
  };
  return map[category?.toLowerCase()] || '📰';
}
