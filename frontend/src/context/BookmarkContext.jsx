import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

const BookmarkContext = createContext(null);

export const BookmarkProvider = ({ children }) => {
  const { user } = useAuth();
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    if (user) fetchBookmarks();
    else setBookmarks([]);
  }, [user]);

  const fetchBookmarks = async () => {
    try {
      const res = await api.get('/bookmarks');
      setBookmarks(res.data.bookmarks);
    } catch {}
  };

  const isBookmarked = useCallback((articleId) => {
    return bookmarks.some(b => b.articleId === articleId);
  }, [bookmarks]);

  const toggleBookmark = async (article) => {
    if (!user) {
      toast.error('Please login to bookmark articles');
      return;
    }
    const id = article.url;
    if (isBookmarked(id)) {
      try {
        await api.delete(`/bookmarks/${encodeURIComponent(id)}`);
        setBookmarks(prev => prev.filter(b => b.articleId !== id));
        toast.success('Bookmark removed');
      } catch (err) {
        toast.error('Failed to remove bookmark');
      }
    } else {
      try {
        const payload = {
          articleId: id,
          title: article.title,
          description: article.description,
          url: article.url,
          urlToImage: article.urlToImage,
          source: article.source?.name,
          author: article.author,
          publishedAt: article.publishedAt,
          category: article.category || 'general'
        };
        const res = await api.post('/bookmarks', payload);
        setBookmarks(prev => [...prev, res.data.bookmark]);
        toast.success('Article bookmarked!');
      } catch (err) {
        toast.error(err.response?.data?.error || 'Failed to bookmark');
      }
    }
  };

  return (
    <BookmarkContext.Provider value={{ bookmarks, isBookmarked, toggleBookmark, fetchBookmarks }}>
      {children}
    </BookmarkContext.Provider>
  );
};

export const useBookmarks = () => {
  const ctx = useContext(BookmarkContext);
  if (!ctx) throw new Error('useBookmarks must be used within BookmarkProvider');
  return ctx;
};
