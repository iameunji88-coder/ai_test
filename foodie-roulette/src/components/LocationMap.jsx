import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, useMap, useMapEvents } from 'react-leaflet';
import Icon from './Icon.jsx';

// 지도가 멈추면 중심 좌표를 부모로 전달
function MoveListener({ onMove }) {
  useMapEvents({
    moveend: (e) => {
      const c = e.target.getCenter();
      onMove({ lat: c.lat, lng: c.lng });
    },
  });
  return null;
}

// 외부에서 location 이 바뀌면(검색/내위치) 지도 중심 이동
function Recenter({ center }) {
  const map = useMap();
  const prev = useRef(center);
  useEffect(() => {
    if (center.lat !== prev.current.lat || center.lng !== prev.current.lng) {
      map.setView([center.lat, center.lng], map.getZoom(), { animate: true });
      prev.current = center;
    }
  }, [center, map]);
  return null;
}

export default function LocationMap({ location, label, onMove, onLocateMe }) {
  return (
    <section className="relative w-full h-[300px] overflow-hidden">
      <MapContainer
        center={[location.lat, location.lng]}
        zoom={15}
        zoomControl={false}
        attributionControl={true}
        style={{ width: '100%', height: '100%' }}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          attribution='&copy; OpenStreetMap &copy; CARTO'
        />
        <MoveListener onMove={onMove} />
        <Recenter center={location} />
      </MapContainer>

      {/* 중앙 고정 핀 */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-[1000]">
        <div className="relative -mt-6">
          <Icon
            name="location_on"
            fill
            className="text-primary text-5xl animate-pin-bounce drop-shadow-lg"
          />
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-2 bg-black/20 rounded-full blur-sm" />
        </div>
      </div>

      {/* 현재 위치 배지 */}
      <div className="absolute top-4 left-4 right-4 flex justify-center z-[1000] pointer-events-none">
        <div className="bg-surface/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg flex items-center gap-2 border border-outline-variant/30 max-w-full">
          <Icon name="my_location" fill className="text-tertiary text-base shrink-0" />
          <span className="font-label-lg text-on-surface truncate">{label}</span>
        </div>
      </div>

      {/* 내 위치 버튼 */}
      <button
        onClick={onLocateMe}
        className="absolute bottom-4 right-4 z-[1000] w-12 h-12 rounded-full bg-surface shadow-lg flex items-center justify-center text-primary active:scale-90 transition-transform border border-outline-variant/30"
        title="내 위치로 이동"
      >
        <Icon name="gps_fixed" fill />
      </button>
    </section>
  );
}
