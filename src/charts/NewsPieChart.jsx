import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import { PieChart as PieChartIcon, Filter, X } from 'lucide-react';
import { useAppContext } from '../hooks/useAppContext';
import { useNavigate } from 'react-router-dom';

const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#06b6d4', '#ec4899', '#84cc16', '#6366f1', '#f97316'];

function CustomTooltip({ active, payload }) {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="glass p-3 text-sm">
        <p className="text-[var(--text-primary)] font-semibold">{data.name}</p>
        <p className="text-[var(--text-muted)]">{data.value} articles</p>
        <p className="text-[var(--text-muted)]">{((data.value / data.total) * 100).toFixed(1)}%</p>
        <p className="text-xs text-[var(--color-primary)] mt-1">Click to filter</p>
      </div>
    );
  }
  return null;
}

export default function NewsPieChart() {
  const { newsData, selectedNewsSource, setSelectedNewsSource } = useAppContext();
  const navigate = useNavigate();

  const sourceCounts = {};
  newsData.forEach((article) => {
    const name = article.source?.name || 'Unknown';
    sourceCounts[name] = (sourceCounts[name] || 0) + 1;
  });

  const total = newsData.length;
  const data = Object.entries(sourceCounts).map(([name, value]) => ({
    name,
    value,
    total,
  }));

  const handleSliceClick = (_, index) => {
    const source = data[index]?.name;
    if (source) {
      setSelectedNewsSource(source);
      navigate('/news');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="glass p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <PieChartIcon className="w-5 h-5 text-[var(--color-accent)]" />
          <h2 className="text-lg font-bold text-[var(--text-primary)]">News by Source</h2>
        </div>
        {selectedNewsSource && (
          <button
            onClick={() => setSelectedNewsSource(null)}
            className="flex items-center gap-1 px-2 py-1 rounded-full bg-[var(--color-primary)]/20 text-[var(--color-primary)] text-xs hover:bg-[var(--color-primary)]/30 transition-colors"
          >
            <Filter className="w-3 h-3" />
            {selectedNewsSource}
            <X className="w-3 h-3" />
          </button>
        )}
      </div>

      {data.length === 0 ? (
        <div className="h-48 flex items-center justify-center text-[var(--text-muted)] text-sm">
          No news data available
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={3}
              dataKey="value"
              onClick={handleSliceClick}
              style={{ cursor: 'pointer' }}
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                  stroke={selectedNewsSource === entry.name ? '#fff' : 'none'}
                  strokeWidth={selectedNewsSource === entry.name ? 3 : 0}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      )}
    </motion.div>
  );
}
