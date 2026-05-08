import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const issIcon = new L.DivIcon({
  className: 'custom-iss-icon',
  html: `<div style="
    width: 24px;
    height: 24px;
    background: #ef4444;
    border-radius: 50%;
    border: 3px solid white;
    box-shadow: 0 0 12px rgba(239,68,68,0.6);
    display: flex;
    align-items: center;
    justify-content: center;
  "><svg width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg></div>`,
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

function MapController({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.panTo([center.lat, center.lon], { animate: true, duration: 1 });
    }
  }, [center, map]);
  return null;
}

export default function IssMap({ current, positions }) {
  const pathCoords = positions.map((p) => [p.lat, p.lon]);

  return (
    <div className="w-full h-80 md:h-96 rounded-xl overflow-hidden relative">
      <MapContainer
        center={current ? [current.lat, current.lon] : [20, 0]}
        zoom={3}
        scrollWheelZoom={true}
        style={{ height: '100%', width: '100%', borderRadius: '0.75rem' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        {current && (
          <>
            <Marker position={[current.lat, current.lon]} icon={issIcon} />
            <MapController center={current} />
          </>
        )}
        {pathCoords.length > 1 && (
          <Polyline
            positions={pathCoords}
            color="#3b82f6"
            weight={3}
            opacity={0.7}
            dashArray="8 4"
          />
        )}
      </MapContainer>
    </div>
  );
}
