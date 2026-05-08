import { motion } from 'framer-motion';
import { RefreshCw, MapPin, Gauge, Clock, Activity, WifiOff } from 'lucide-react';
import { useIssTracking } from '../hooks/useIssTracking';
import { formatCoordinate, formatSpeed, formatTime } from '../utils/formatters';
import IssMap from '../map/IssMap';

export default function IssTracker() {
  const { current, positions, currentSpeed, lastUpdated, totalTracked, loading, usingFallback, refresh } =
    useIssTracking();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-4"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-[var(--text-primary)] flex items-center gap-2">
          <Activity className="w-5 h-5 text-[var(--color-primary)]" />
          ISS Live Tracking
          {usingFallback && (
            <span className="text-xs font-normal text-amber-400 flex items-center gap-1 ml-2 px-2 py-0.5 rounded-full bg-amber-400/10">
              <WifiOff className="w-3 h-3" />
              Simulated
            </span>
          )}
        </h2>
        <button
          onClick={refresh}
          disabled={loading}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--color-primary)] text-white text-sm font-medium hover:bg-[var(--color-primary-dark)] transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard
          icon={<MapPin className="w-4 h-4" />}
          label="Latitude"
          value={current ? formatCoordinate(current.lat, true) : '--'}
        />
        <StatCard
          icon={<MapPin className="w-4 h-4" />}
          label="Longitude"
          value={current ? formatCoordinate(current.lon, false) : '--'}
        />
        <StatCard
          icon={<Gauge className="w-4 h-4" />}
          label="Speed"
          value={`${formatSpeed(currentSpeed)} km/h`}
        />
        <StatCard
          icon={<Clock className="w-4 h-4" />}
          label="Last Updated"
          value={lastUpdated ? formatTime(lastUpdated) : '--'}
        />
      </div>

      <IssMap current={current} positions={positions} />

      <div className="flex items-center justify-between text-xs text-[var(--text-muted)] px-1">
        <span>Total tracked positions: {totalTracked}</span>
        <span>Auto-updates every 15 seconds</span>
      </div>
    </motion.div>
  );
}

function StatCard({ icon, label, value }) {
  return (
    <div className="glass p-3">
      <div className="flex items-center gap-2 text-[var(--text-muted)] text-xs mb-1">
        {icon}
        {label}
      </div>
      <div className="text-[var(--text-primary)] font-semibold text-sm md:text-base truncate">
        {value}
      </div>
    </div>
  );
}
