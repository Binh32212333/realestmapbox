const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN;

export function getMapboxToken() {
  if (!MAPBOX_TOKEN) {
    throw new Error('VITE_MAPBOX_TOKEN is not configured');
  }
  return MAPBOX_TOKEN;
}

export function getMapStyle(style = 'streets-v12') {
  return `mapbox://styles/mapbox/${style}`;
}

export function getMarkerColor(price) {
  if (!price) return '#1976d2';
  if (price < 200000) return '#2e7d32';
  if (price < 500000) return '#ef6c00';
  return '#d32f2f';
}

export function formatDuration(minutes) {
  if (minutes < 60) {
    return `${minutes} min`;
  }
  const hours = Math.floor(minutes / 60);
  const remaining = minutes % 60;
  return `${hours}h ${remaining}m`;
}

