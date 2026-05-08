import { format, parseISO } from 'date-fns';

export function formatDate(dateInput) {
  if (!dateInput) return 'N/A';
  try {
    const date = typeof dateInput === 'string' ? parseISO(dateInput) : new Date(dateInput);
    return format(date, 'MMM dd, yyyy HH:mm');
  } catch {
    return 'Invalid date';
  }
}

export function formatTime(dateInput) {
  if (!dateInput) return 'N/A';
  try {
    const date = typeof dateInput === 'string' ? parseISO(dateInput) : new Date(dateInput);
    return format(date, 'HH:mm:ss');
  } catch {
    return 'Invalid time';
  }
}

export function formatSpeed(speed) {
  if (speed == null || isNaN(speed)) return '0.0';
  return speed.toFixed(1);
}

export function formatCoordinate(value, isLat) {
  if (value == null || isNaN(value)) return 'N/A';
  const direction = isLat ? (value >= 0 ? 'N' : 'S') : value >= 0 ? 'E' : 'W';
  return `${Math.abs(value).toFixed(4)} ${direction}`;
}
