import { motion } from 'framer-motion';
import { Newspaper, AlertCircle, WifiOff, Filter, X } from 'lucide-react';
import { useNews } from '../hooks/useNews';
import { useAppContext } from '../hooks/useAppContext';
import NewsSearch from '../components/NewsSearch';
import NewsCard from '../components/NewsCard';
import SkeletonCard from '../components/SkeletonCard';
import { useEffect } from 'react';

export default function NewsPage() {
  const {
    articles: rawArticles,
    loading,
    error,
    usingFallback,
    refresh,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
  } = useNews();
  const { selectedNewsSource, setSelectedNewsSource } = useAppContext();

  useEffect(() => {
    return () => {
      setSelectedNewsSource(null);
    };
  }, [setSelectedNewsSource]);

  const articles = selectedNewsSource
    ? rawArticles.filter((a) => (a.source?.name || 'Unknown') === selectedNewsSource)
    : rawArticles;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-2 flex-wrap">
        <Newspaper className="w-6 h-6 text-[var(--color-primary)]" />
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">News Dashboard</h1>
        {usingFallback && (
          <span className="text-xs font-normal text-amber-400 flex items-center gap-1 ml-2 px-2 py-0.5 rounded-full bg-amber-400/10">
            <WifiOff className="w-3 h-3" />
            Demo Data
          </span>
        )}
        {selectedNewsSource && (
          <span className="flex items-center gap-1 ml-2 px-3 py-1 rounded-full bg-[var(--color-primary)]/20 text-[var(--color-primary)] text-sm">
            <Filter className="w-3 h-3" />
            {selectedNewsSource}
            <button onClick={() => setSelectedNewsSource(null)}>
              <X className="w-3 h-3 hover:text-[var(--color-danger)]" />
            </button>
          </span>
        )}
      </div>

      <NewsSearch
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        sortBy={sortBy}
        setSortBy={setSortBy}
        onRefresh={refresh}
        loading={loading}
      />

      {error && !articles.length && (
        <div className="glass p-6 text-center">
          <AlertCircle className="w-8 h-8 text-[var(--color-danger)] mx-auto mb-2" />
          <p className="text-[var(--text-secondary)]">{error}</p>
          <button
            onClick={refresh}
            className="mt-3 px-4 py-2 rounded-lg bg-[var(--color-primary)] text-white text-sm font-medium hover:bg-[var(--color-primary-dark)] transition-colors"
          >
            Retry
          </button>
        </div>
      )}

      {loading && !articles.length ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} className="h-80" />
          ))}
        </div>
      ) : (
        <>
          <div className="text-sm text-[var(--text-muted)] mb-2">
            Showing {articles.length} article{articles.length !== 1 ? 's' : ''}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {articles.map((article, index) => (
              <NewsCard key={`${article.url}-${index}`} article={article} index={index} />
            ))}
          </div>
          {articles.length === 0 && !loading && (
            <div className="glass p-12 text-center text-[var(--text-muted)]">
              No articles found matching your search.
            </div>
          )}
        </>
      )}
    </motion.div>
  );
}
