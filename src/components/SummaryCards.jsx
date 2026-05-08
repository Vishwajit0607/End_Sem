import { motion } from 'framer-motion';
import { MapPin, Gauge, Users, Newspaper, Activity, Signal, WifiOff } from 'lucide-react';
import { useAppContext } from '../hooks/useAppContext';
import { formatCoordinate, formatSpeed } from '../utils/formatters';

export default function SummaryCards() {
  const {
    issCurrent,
    issPositions,
    issSpeedHistory,
    astrosData,
    newsData,
  } = useAppContext();

  const currentSpeed =
    issSpeedHistory.length > 0
      ? issSpeedHistory[issSpeedHistory.length - 1].speed
      : 0;

  const cards = [
    {
      label: 'Latitude',
      value: issCurrent ? formatCoordinate(issCurrent.lat, true) : '--',
      icon: <MapPin className="w-5 h-5" />,
      color: 'text-blue-500',
      bg: 'bg-blue-500/10',
      fallback: false,
    },
    {
      label: 'Longitude',
      value: issCurrent ? formatCoordinate(issCurrent.lon, false) : '--',
      icon: <MapPin className="w-5 h-5" />,
      color: 'text-blue-500',
      bg: 'bg-blue-500/10',
      fallback: false,
    },
    {
      label: 'ISS Speed',
      value: `${formatSpeed(currentSpeed)} km/h`,
      icon: <Gauge className="w-5 h-5" />,
      color: 'text-amber-500',
      bg: 'bg-amber-500/10',
      fallback: false,
    },
    {
      label: 'Tracked Positions',
      value: issPositions.length.toString(),
      icon: <Activity className="w-5 h-5" />,
      color: 'text-emerald-500',
      bg: 'bg-emerald-500/10',
      fallback: false,
    },
    {
      label: 'People in Space',
      value: astrosData?.number?.toString() || '0',
      icon: <Users className="w-5 h-5" />,
      color: 'text-violet-500',
      bg: 'bg-violet-500/10',
      fallback: false,
    },
    {
      label: 'News Articles',
      value: newsData.length.toString(),
      icon: <Newspaper className="w-5 h-5" />,
      color: 'text-rose-500',
      bg: 'bg-rose-500/10',
      fallback: false,
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
      {cards.map((card, index) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.05 }}
          className="glass p-4 relative overflow-hidden"
        >
          {card.fallback && (
            <div className="absolute top-2 right-2" title="Using fallback data">
              <WifiOff className="w-3 h-3 text-[var(--text-muted)]" />
            </div>
          )}
          {!card.fallback && card.value !== '--' && card.value !== '0' && (
            <div className="absolute top-2 right-2" title="Live data">
              <Signal className="w-3 h-3 text-emerald-400" />
            </div>
          )}
          <div className={`w-9 h-9 rounded-lg ${card.bg} ${card.color} flex items-center justify-center mb-2`}>
            {card.icon}
          </div>
          <div className="text-xs text-[var(--text-muted)] uppercase tracking-wide mb-0.5">
            {card.label}
          </div>
          <div className="text-lg font-bold text-[var(--text-primary)] truncate">
            {card.value}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
