import React, { useEffect, useState, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { FiFilter, FiGrid, FiList, FiRefreshCw } from 'react-icons/fi';
import api from '../api/axios';
import NewsGrid from '../components/News/NewsGrid';
import NewsCard from '../components/News/NewsCard';
import { CATEGORIES } from '../utils/categoryUtils';

const COUNTRIES = [
  { code: 'in', label: '🇮🇳 India' },
  { code: 'us', label: '🇺🇸 USA' },
  { code: 'gb', label: '🇬🇧 UK' },
  { code: 'au', label: '🇦🇺 Australia' },
];

const LANGUAGES = [
  { code: 'en', label: 'English' },
];

export default function Category() {
  const { category } = useParams();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [country, setCountry] = useState('in');
  const [language, setLanguage] = useState('en');
  const [layout, setLayout] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);

  const catMeta = CATEGORIES.find(c => c.key === category) || { emoji: '📰', label: category };

  const fetchNews = useCallback(async (pg = 1, reset = false) => {
    setLoading(true);
    try {
      const res = await api.get(`/news/category/${category}`, {
        params: { country, language, page: pg, pageSize: 20 }
      });
      const newArticles = res.data.articles || [];
      setArticles(reset ? newArticles : prev => [...prev, ...newArticles]);
      setTotal(res.data.totalResults || 0);
      setPage(pg);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [category, country, language]);

  useEffect(() => {
    setArticles([]);
    setPage(1);
    fetchNews(1, true);
  }, [category, country, language]);

  const loadMore = () => fetchNews(page + 1, false);

  return (
    <div className="animate-fade-in space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-gray-900 dark:text-white flex items-center gap-3">
            <span className="text-4xl">{catMeta.emoji}</span>
            <span>{catMeta.label}</span>
          </h1>
          {total > 0 && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {total.toLocaleString()} articles found
            </p>
          )}
        </div>
        <div className="flex items-center gap-2">
          {/* Layout toggle */}
          <button onClick={() => setLayout('grid')}
            className={`p-2 rounded-lg transition-colors ${layout === 'grid' ? 'bg-primary-100 text-primary-600' : 'hover:bg-gray-100 dark:hover:bg-dark-border text-gray-500'}`}>
            <FiGrid className="w-5 h-5" />
          </button>
          <button onClick={() => setLayout('list')}
            className={`p-2 rounded-lg transition-colors ${layout === 'list' ? 'bg-primary-100 text-primary-600' : 'hover:bg-gray-100 dark:hover:bg-dark-border text-gray-500'}`}>
            <FiList className="w-5 h-5" />
          </button>
          {/* Filter toggle */}
          <button onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors
              ${showFilters ? 'bg-primary-600 text-white' : 'bg-gray-100 dark:bg-dark-border text-gray-700 dark:text-gray-300 hover:bg-gray-200'}`}>
            <FiFilter className="w-4 h-4" /> Filters
          </button>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="card p-4 flex flex-wrap gap-6 animate-slide-up">
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase mb-2 block">Country</label>
            <div className="flex flex-wrap gap-2">
              {COUNTRIES.map(c => (
                <button key={c.code} onClick={() => setCountry(c.code)}
                  className={`px-3 py-1.5 rounded-lg text-sm border transition-all
                    ${country === c.code ? 'bg-primary-600 text-white border-primary-600' : 'border-gray-200 dark:border-dark-border text-gray-700 dark:text-gray-300 hover:border-primary-400'}`}>
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Articles */}
      {layout === 'grid' ? (
        <NewsGrid articles={articles} category={category} loading={loading && page === 1} cols={3} />
      ) : (
        <div className="space-y-3">
          {loading && page === 1
            ? [...Array(6)].map((_, i) => <div key={i} className="skeleton h-24 rounded-xl" />)
            : articles.map((article, i) => (
              <NewsCard key={article.url || i} article={article} category={category} layout="list" />
            ))
          }
        </div>
      )}

      {/* Load More */}
      {!loading && articles.length > 0 && articles.length < total && (
        <div className="text-center pt-4">
          <button onClick={loadMore} className="btn-primary flex items-center gap-2 mx-auto">
            <FiRefreshCw className="w-4 h-4" /> Load More
          </button>
        </div>
      )}
      {loading && page > 1 && (
        <div className="text-center py-4">
          <div className="inline-block w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin" />
        </div>
      )}
    </div>
  );
}
