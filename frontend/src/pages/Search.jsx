import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiSearch, FiFilter } from 'react-icons/fi';
import api from '../api/axios';
import NewsCard from '../components/News/NewsCard';

const DATE_FILTERS = [
  { label: 'Any time', value: '' },
  { label: 'Today', value: 'today' },
  { label: 'Yesterday', value: 'yesterday' },
  { label: 'Last Week', value: 'week' },
];

function getDateRange(filter) {
  const now = new Date();
  if (filter === 'today') {
    const from = new Date(now); from.setHours(0, 0, 0, 0);
    return { from: from.toISOString(), to: now.toISOString() };
  }
  if (filter === 'yesterday') {
    const from = new Date(now); from.setDate(from.getDate() - 1); from.setHours(0, 0, 0, 0);
    const to = new Date(now); to.setHours(0, 0, 0, 0);
    return { from: from.toISOString(), to: to.toISOString() };
  }
  if (filter === 'week') {
    const from = new Date(now); from.setDate(from.getDate() - 7);
    return { from: from.toISOString(), to: now.toISOString() };
  }
  return {};
}

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [inputValue, setInputValue] = useState(query);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [dateFilter, setDateFilter] = useState('');
  const [page, setPage] = useState(1);

  useEffect(() => {
    const q = searchParams.get('q');
    if (q) {
      setQuery(q);
      setInputValue(q);
    }
  }, [searchParams]);

  useEffect(() => {
    if (query.trim().length >= 2) {
      setPage(1);
      doSearch(query, 1, true);
    } else {
      setArticles([]);
    }
  }, [query, dateFilter]);

  const doSearch = async (q, pg = 1, reset = false) => {
    setLoading(true);
    try {
      const dateRange = getDateRange(dateFilter);
      const res = await api.get('/news/search', {
        params: { q, page: pg, pageSize: 20, ...dateRange }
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
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim().length >= 2) {
      setSearchParams({ q: inputValue.trim() });
      setQuery(inputValue.trim());
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in space-y-6">
      {/* Search Input */}
      <form onSubmit={handleSubmit} className="relative">
        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6" />
        <input
          type="text"
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
          placeholder="Search for news, topics, people..."
          className="input-field pl-12 pr-32 py-4 text-base shadow-md"
        />
        <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 btn-primary py-2 px-4 text-sm">
          Search
        </button>
      </form>

      {/* Date Filters */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center gap-1">
          <FiFilter className="w-4 h-4" /> Date:
        </span>
        {DATE_FILTERS.map(f => (
          <button key={f.value} onClick={() => setDateFilter(f.value)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-all
              ${dateFilter === f.value ? 'bg-primary-600 text-white border-primary-600' : 'border-gray-200 dark:border-dark-border text-gray-600 dark:text-gray-400 hover:border-primary-400'}`}>
            {f.label}
          </button>
        ))}
      </div>

      {/* Results header */}
      {query && (
        <div className="flex items-baseline gap-2">
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">
            Results for "<span className="text-primary-600">{query}</span>"
          </h1>
          {total > 0 && (
            <span className="text-sm text-gray-500 dark:text-gray-400">{total.toLocaleString()} articles</span>
          )}
        </div>
      )}

      {/* Articles */}
      {loading && page === 1 ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => <div key={i} className="skeleton h-28 rounded-xl" />)}
        </div>
      ) : articles.length === 0 && query ? (
        <div className="text-center py-20 text-gray-400">
          <div className="text-5xl mb-4">🔍</div>
          <p className="text-lg font-medium">No results found for "{query}"</p>
          <p className="text-sm mt-1">Try different keywords or remove filters</p>
        </div>
      ) : (
        <div className="space-y-3">
          {articles.map((article, i) => (
            <NewsCard key={article.url || i} article={article} category="general" layout="list" />
          ))}
        </div>
      )}

      {/* Load More */}
      {!loading && articles.length > 0 && articles.length < total && (
        <div className="text-center pt-4">
          <button onClick={() => doSearch(query, page + 1)} className="btn-primary">Load More</button>
        </div>
      )}
    </div>
  );
}
