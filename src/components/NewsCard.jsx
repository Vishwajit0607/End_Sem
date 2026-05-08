import { motion } from 'framer-motion';
import { ExternalLink, Calendar, User } from 'lucide-react';
import { formatDate } from '../utils/formatters';

export default function NewsCard({ article, index }) {
  const imageUrl = article.urlToImage || 'https://via.placeholder.com/400x200?text=No+Image';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="glass overflow-hidden flex flex-col h-full hover:shadow-xl transition-shadow duration-300"
    >
      <div className="h-40 overflow-hidden relative">
        <img
          src={imageUrl}
          alt={article.title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/400x200?text=No+Image';
          }}
        />
        <div className="absolute top-2 left-2">
          <span className="px-2 py-1 rounded-md bg-[var(--color-primary)] text-white text-xs font-medium">
            {article.source?.name || 'Unknown'}
          </span>
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-base font-semibold text-[var(--text-primary)] line-clamp-2 mb-2">
          {article.title}
        </h3>

        <div className="flex items-center gap-3 text-xs text-[var(--text-muted)] mb-2">
          {article.author && (
            <span className="flex items-center gap-1">
              <User className="w-3 h-3" />
              {article.author.slice(0, 30)}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {formatDate(article.publishedAt)}
          </span>
        </div>

        <p className="text-sm text-[var(--text-secondary)] line-clamp-3 mb-3 flex-1">
          {article.description || 'No description available.'}
        </p>

        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-primary)] hover:text-[var(--color-primary-dark)] transition-colors"
        >
          Read More
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </motion.div>
  );
}
