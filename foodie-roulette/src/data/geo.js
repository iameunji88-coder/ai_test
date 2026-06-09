// Nominatim (OpenStreetMap) 기반 지오코딩 — API 키 불필요.

const NOMINATIM = 'https://nominatim.openstreetmap.org';

// 좌표 → 한글 주소 (역지오코딩)
export async function reverseGeocode(lat, lng) {
  try {
    const url = `${NOMINATIM}/reverse?format=jsonv2&lat=${lat}&lon=${lng}&accept-language=ko&zoom=16`;
    const res = await fetch(url, { headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    const a = data.address || {};
    const parts = [
      a.city || a.province || a.state,
      a.borough || a.city_district || a.county,
      a.suburb || a.neighbourhood || a.quarter || a.town || a.village,
    ].filter(Boolean);
    const label = parts.join(' ');
    return label || data.display_name?.split(',').slice(0, 2).join(' ') || '선택한 위치';
  } catch {
    return null;
  }
}

// 주소/장소명 검색 → 좌표 (지오코딩)
export async function searchPlace(query) {
  try {
    const url = `${NOMINATIM}/search?format=jsonv2&q=${encodeURIComponent(
      query
    )}&accept-language=ko&limit=5&countrycodes=kr`;
    const res = await fetch(url, { headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    return data.map((d) => ({
      label: d.display_name,
      lat: parseFloat(d.lat),
      lng: parseFloat(d.lon),
    }));
  } catch {
    return [];
  }
}
