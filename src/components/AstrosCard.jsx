import { motion } from 'framer-motion';
import { Users, RefreshCw, Globe, WifiOff, AlertCircle } from 'lucide-react';
import { useAstros } from '../hooks/useAstros';
import SkeletonCard from './SkeletonCard';

export default function AstrosCard() {
  const { data, loading, error, usingFallback, refresh } = useAstros();

  if (loading && !data) {
    return <SkeletonCard />;
  }

  const people = data?.people || [];
  const total = data?.number || 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="glass p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
          <Users className="w-5 h-5 text-[var(--color-success)]" />
          People in Space
          {usingFallback && (
            <span className="text-xs font-normal text-amber-400 flex items-center gap-1 ml-1 px-2 py-0.5 rounded-full bg-amber-400/10">
              <WifiOff className="w-3 h-3" />
              Fallback
            </span>
          )}
        </h2>
        <button
          onClick={refresh}
          disabled={loading}
          className="p-1.5 rounded-lg hover:bg-[var(--card-bg)] transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 text-[var(--text-secondary)] ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {error && !data && (
        <div className="text-center py-4">
          <AlertCircle className="w-8 h-8 text-[var(--color-danger)] mx-auto mb-2" />
          <p className="text-sm text-[var(--text-secondary)] mb-2">{error}</p>
          <button
            onClick={refresh}
            className="px-3 py-1.5 rounded-lg bg-[var(--color-primary)] text-white text-sm hover:bg-[var(--color-primary-dark)] transition-colors"
          >
            Retry
          </button>
        </div>
      )}

      {data && (
        <>
          <div className="mb-4">
            <div className="text-3xl font-bold text-gradient">{total}</div>
            <div className="text-sm text-[var(--text-muted)]">Humans currently in orbit</div>
          </div>

          <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
            {people.map((person, index) => (
              <motion.div
                key={`${person.name}-${index}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.03 }}
                className="flex items-center gap-3 p-2 rounded-lg bg-[var(--card-bg)] hover:bg-[var(--border-color)] transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-[var(--color-primary)]/20 flex items-center justify-center flex-shrink-0">
                  <Globe className="w-4 h-4 text-[var(--color-primary)]" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-medium text-[var(--text-primary)] truncate">
                    {person.name}
                  </div>
                  <div className="text-xs text-[var(--text-muted)]">{person.craft}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </>
      )}
    </motion.div>
  );
}
