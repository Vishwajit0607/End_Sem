import { motion } from 'framer-motion';

export default function SkeletonCard({ className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`glass p-4 ${className}`}
    >
      <div className="animate-pulse space-y-3">
        <div className="h-4 bg-[var(--border-color)] rounded w-3/4" />
        <div className="h-3 bg-[var(--border-color)] rounded w-1/2" />
        <div className="h-3 bg-[var(--border-color)] rounded w-full" />
        <div className="h-3 bg-[var(--border-color)] rounded w-5/6" />
      </div>
    </motion.div>
  );
}

export function SkeletonMap() {
  return (
    <div className="glass p-4">
      <div className="animate-pulse">
        <div className="h-80 md:h-96 bg-[var(--border-color)] rounded-xl" />
      </div>
    </div>
  );
}

export function SkeletonCircle() {
  return (
    <div className="glass p-4 flex items-center justify-center">
      <div className="animate-pulse">
        <div className="w-40 h-40 rounded-full bg-[var(--border-color)]" />
      </div>
    </div>
  );
}
