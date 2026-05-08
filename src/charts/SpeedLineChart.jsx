import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';
import { useAppContext } from '../hooks/useAppContext';

function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div className="glass p-3 text-sm">
        <p className="text-[var(--text-muted)] mb-1">Reading #{label}</p>
        <p className="text-[var(--text-primary)] font-semibold">
          {Number(payload[0].value).toFixed(1)} km/h
        </p>
      </div>
    );
  }
  return null;
}

export default function SpeedLineChart() {
  const { issSpeedHistory } = useAppContext();

  const data = issSpeedHistory.map((item, index) => ({
    index: index + 1,
    speed: item.speed,
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass p-5"
    >
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="w-5 h-5 text-[var(--color-warning)]" />
        <h2 className="text-lg font-bold text-[var(--text-primary)]">ISS Speed History</h2>
      </div>

      {data.length === 0 ? (
        <div className="h-48 flex items-center justify-center text-[var(--text-muted)] text-sm">
          Collecting speed data...
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
            <XAxis
              dataKey="index"
              stroke="var(--text-muted)"
              tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
              label={{ value: 'Reading #', position: 'insideBottom', offset: -5, fill: 'var(--text-muted)' }}
            />
            <YAxis
              stroke="var(--text-muted)"
              tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
              label={{ value: 'km/h', angle: -90, position: 'insideLeft', fill: 'var(--text-muted)' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="speed"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ fill: '#3b82f6', r: 3 }}
              activeDot={{ r: 5, fill: '#8b5cf6' }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </motion.div>
  );
}
