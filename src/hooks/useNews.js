import { useEffect, useState, useCallback } from 'react';
import { fetchNews, getCachedNews, setCachedNews } from '../api/news';
import { useAppContext } from './useAppContext';
import toast from 'react-hot-toast';

const NEWS_API_KEY = import.meta.env.VITE_NEWS_API_KEY;

export function useNews() {
  const { newsData, setNewsData } = useAppContext();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [usingFallback, setUsingFallback] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('date-desc');

  const loadNews = useCallback(
    async (force = false) => {
      if (!force) {
        const cached = getCachedNews();
        if (cached) {
          setNewsData(cached);
          return;
        }
      }

      setLoading(true);
      setError(null);
      try {
        const data = await fetchNews(NEWS_API_KEY);
        const articles = data.articles || [];
        setNewsData(articles);
        setUsingFallback(data.fallback || false);
        if (!data.fallback) {
          setCachedNews(articles);
        }
        if (force) toast.success(data.fallback ? 'Demo news loaded' : 'News refreshed');
      } catch (err) {
        setError(err.message || 'Failed to fetch news');
        toast.error('Failed to fetch news');
      } finally {
        setLoading(false);
      }
    },
    [setNewsData]
  );

  useEffect(() => {
    const timer = setTimeout(() => loadNews(false), 0);
    return () => clearTimeout(timer);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const refresh = useCallback(() => {
    loadNews(true);
  }, [loadNews]);

  const filteredNews = newsData.filter((article) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      (article.title && article.title.toLowerCase().includes(q)) ||
      (article.description && article.description.toLowerCase().includes(q))
    );
  });

  const sortedNews = [...filteredNews].sort((a, b) => {
    if (sortBy === 'date-desc') {
      return new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0);
    }
    if (sortBy === 'date-asc') {
      return new Date(a.publishedAt || 0) - new Date(b.publishedAt || 0);
    }
    if (sortBy === 'source-asc') {
      return (a.source?.name || '').localeCompare(b.source?.name || '');
    }
    if (sortBy === 'source-desc') {
      return (b.source?.name || '').localeCompare(a.source?.name || '');
    }
    return 0;
  });

  return {
    articles: sortedNews,
    loading,
    error,
    usingFallback,
    refresh,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
  };
}
