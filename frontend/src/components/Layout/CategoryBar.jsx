import React, { useRef } from 'react';
import { Link, useParams, useLocation } from 'react-router-dom';

const categories = [
  { key: 'home', label: 'Home', emoji: '🏠', path: '/' },
  { key: 'sports', label: 'Sports', emoji: '🏏', path: '/category/sports' },
  { key: 'politics', label: 'Politics', emoji: '🏛', path: '/category/politics' },
  { key: 'business', label: 'Business', emoji: '💼', path: '/category/business' },
  { key: 'technology', label: 'Technology', emoji: '💻', path: '/category/technology' },
  { key: 'entertainment', label: 'Entertainment', emoji: '🎬', path: '/category/entertainment' },
  { key: 'world', label: 'World', emoji: '🌍', path: '/category/world' },
  { key: 'health', label: 'Health', emoji: '🏥', path: '/category/health' },
  { key: 'science', label: 'Science', emoji: '🔬', path: '/category/science' },
  { key: 'automobile', label: 'Automobile', emoji: '🚗', path: '/category/automobile' },
  { key: 'education', label: 'Education', emoji: '🎓', path: '/category/education' },
];

export default function CategoryBar() {
  const { category } = useParams();
  const location = useLocation();
  const scrollRef = useRef(null);

  const isActive = (cat) => {
    if (cat.key === 'home') return location.pathname === '/';
    return location.pathname === cat.path;
  };

  return (
    <div className="bg-white dark:bg-dark-card border-b border-gray-200 dark:border-dark-border sticky top-16 z-40">
      <div className="max-w-7xl mx-auto px-4">
        <div
          ref={scrollRef}
          className="flex items-center gap-1 overflow-x-auto py-2 scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {categories.map(cat => (
            <Link
              key={cat.key}
              to={cat.path}
              className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap
                ${isActive(cat)
                  ? 'bg-primary-600 text-white shadow-md'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-dark-border hover:text-gray-900 dark:hover:text-white'
                }`}
            >
              <span>{cat.emoji}</span>
              <span>{cat.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
