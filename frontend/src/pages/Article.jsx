import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { FiArrowLeft, FiExternalLink, FiShare2, FiBookmark, FiUser, FiCalendar } from 'react-icons/fi';
import { BsBookmarkFill } from 'react-icons/bs';
import { FacebookShareButton, TwitterShareButton, WhatsappShareButton,
  FacebookIcon, TwitterIcon, WhatsappIcon } from 'react-share';
import { motion } from 'framer-motion';
import api from '../api/axios';
import AIFeatures from '../components/AI/AIFeatures';
import NewsCard from '../components/News/NewsCard';
import { useBookmarks } from '../context/BookmarkContext';
import { useAuth } from '../context/AuthContext';
import { formatFullDate, formatDistance } from '../utils/dateUtils';
import { getCategoryColor } from '../utils/categoryUtils';

export default function Article() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const [related, setRelated] = useState([]);
  const [showShare, setShowShare] = useState(false);

  const article = state?.article;
  const category = state?.category || 'general';

  useEffect(() => {
    if (!article) return;

    // Track read history
    if (user) {
      api.post('/news/read-history', {
        articleId: article.url,
        title: article.title,
        category
      }).catch(() => {});
    }

    // Fetch related news
    api.get(`/news/category/${category}`, { params: { pageSize: 4 } })
      .then(res => {
        const filtered = (res.data.articles || []).filter(a => a.url !== article.url);
        setRelated(filtered.slice(0, 3));
      })
      .catch(() => {});

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [article?.url]);

  if (!article) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 mb-4">Article not found.</p>
        <button onClick={() => navigate('/')} className="btn-primary">Go Home</button>
      </div>
    );
  }

  const bookmarked = isBookmarked(article.url);
  const { bg, text } = getCategoryColor(category);

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
      {/* Back button */}
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-primary-600 mb-6 transition-colors">
        <FiArrowLeft className="w-5 h-5" />
        <span className="text-sm font-medium">Back</span>
      </button>

      <article>
        {/* Category badge */}
        <span className={`category-badge ${bg} ${text} mb-4 inline-block capitalize`}>
          {category}
        </span>

        {/* Title */}
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 dark:text-white leading-tight mb-4 font-display">
          {article.title}
        </h1>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-6 pb-6 border-b border-gray-100 dark:border-dark-border">
          {article.author && (
            <span className="flex items-center gap-1.5">
              <FiUser className="w-4 h-4" />
              <span className="font-medium text-gray-700 dark:text-gray-300">{article.author}</span>
            </span>
          )}
          <span className="flex items-center gap-1.5">
            <FiCalendar className="w-4 h-4" />
            {formatFullDate(article.publishedAt)}
          </span>
          <span className="font-medium text-primary-600 dark:text-primary-400">
            {article.source?.name}
          </span>
          <span className="text-gray-400">{formatDistance(article.publishedAt)}</span>
        </div>

        {/* Hero Image */}
        {article.urlToImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative rounded-2xl overflow-hidden mb-6 shadow-lg"
          >
            <img
              src={article.urlToImage}
              alt={article.title}
              className="w-full h-64 sm:h-80 object-cover"
              onError={e => e.target.style.display = 'none'}
            />
          </motion.div>
        )}

        {/* Description */}
        {article.description && (
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-4 font-medium">
            {article.description}
          </p>
        )}

        {/* Content */}
        {article.content && (
          <div className="prose dark:prose-invert max-w-none mb-6">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
              {article.content.replace(/\[\+\d+ chars\]/, '')}
            </p>
          </div>
        )}

        {/* Read Original */}
        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 btn-primary mb-6"
        >
          <FiExternalLink className="w-4 h-4" />
          Read Full Article
        </a>

        {/* Actions */}
        <div className="flex items-center gap-3 py-4 border-y border-gray-100 dark:border-dark-border mb-6">
          {/* Bookmark */}
          <button
            onClick={() => toggleBookmark({ ...article, category })}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all border
              ${bookmarked
                ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 border-primary-200 dark:border-primary-800'
                : 'bg-gray-50 dark:bg-dark-border text-gray-700 dark:text-gray-300 border-gray-200 dark:border-dark-border hover:border-primary-400'}`}
          >
            {bookmarked ? <BsBookmarkFill className="w-4 h-4" /> : <FiBookmark className="w-4 h-4" />}
            {bookmarked ? 'Saved' : 'Bookmark'}
          </button>

          {/* Share */}
          <div className="relative">
            <button
              onClick={() => setShowShare(!showShare)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm bg-gray-50 dark:bg-dark-border text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-dark-border hover:border-primary-400 transition-all"
            >
              <FiShare2 className="w-4 h-4" /> Share
            </button>
            {showShare && (
              <div className="absolute left-0 mt-2 flex gap-2 bg-white dark:bg-dark-card p-3 rounded-xl shadow-xl border border-gray-100 dark:border-dark-border z-10">
                <FacebookShareButton url={article.url} quote={article.title}>
                  <FacebookIcon size={36} round />
                </FacebookShareButton>
                <TwitterShareButton url={article.url} title={article.title}>
                  <TwitterIcon size={36} round />
                </TwitterShareButton>
                <WhatsappShareButton url={article.url} title={article.title}>
                  <WhatsappIcon size={36} round />
                </WhatsappShareButton>
              </div>
            )}
          </div>
        </div>
      </article>

      {/* AI Features */}
      <AIFeatures article={article} />

      {/* Related News */}
      {related.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Related News</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((a, i) => (
              <NewsCard key={a.url || i} article={a} category={category} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
