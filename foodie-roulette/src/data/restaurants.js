import { CATEGORIES, categoryById } from './categories.js';

// ── 음식 사진 풀 (Unsplash) ──────────────────────────────────────────
// OSM 에는 사진이 없으므로 카테고리별 큐레이션 이미지를 결정적으로 매핑한다.
const PHOTO_POOL = {
  kr: [
    'photo-1498654896293-37aacf113fd9',
    'photo-1583224944844-5b268c057b72',
    'photo-1590301157890-4810ed352733',
  ],
  jp: [
    'photo-1569718212165-3a8278d5f624',
    'photo-1617196034796-73dfa7b1fd56',
    'photo-1611143669185-af224c5e3252',
  ],
  cn: ['photo-1525755662778-989d0524087e', 'photo-1563245372-f21724e3856d'],
  pz: ['photo-1513104890138-7c749659a591', 'photo-1565299624946-b28f40a0ae38'],
  ck: ['photo-1626645738196-c2a7c87a8f58', 'photo-1562967914-608f82629710'],
  ws: ['photo-1414235077428-338989a2e8c0', 'photo-1546069901-ba9599a7e63c'],
  ds: ['photo-1551024601-bec78aea704b', 'photo-1488477181946-6428a0291777'],
  cf: ['photo-1495474472287-4d71bcdd2085', 'photo-1453614512568-c4024d13c247'],
  sn: ['photo-1635363638580-c2809d049eee', 'photo-1626074353765-517a681e40be'],
  br: ['photo-1568901346375-23c9450c58cd', 'photo-1571091718767-18b5b1457add'],
  default: ['photo-1504674900247-0877df9cc836', 'photo-1517248135467-4c7edcad34c4'],
};

function photoFor(catId, seed) {
  const pool = PHOTO_POOL[catId] || PHOTO_POOL.default;
  const id = pool[Math.abs(seed) % pool.length];
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=500&q=70`;
}

// 문자열 → 결정적 정수 해시 (평점/사진/영업여부를 안정적으로 생성)
function hashStr(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h << 5) - h + str.charCodeAt(i);
    h |= 0;
  }
  return h;
}

// 하버사인 거리 (km)
export function distanceKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// OSM cuisine 태그를 우리 카테고리 id 로 매핑
function cuisineToCategory(cuisineTag, amenity) {
  const c = (cuisineTag || '').toLowerCase();
  for (const cat of CATEGORIES) {
    if (cat.osm.some((kw) => c.includes(kw))) return cat.id;
  }
  if (amenity === 'cafe') return 'cf';
  if (amenity === 'fast_food') return 'br';
  return 'kr';
}

// Overpass 결과 element → 우리 식당 객체
function toRestaurant(el, origin) {
  const tags = el.tags || {};
  const lat = el.lat ?? el.center?.lat;
  const lng = el.lon ?? el.center?.lon;
  if (lat == null || lng == null) return null;
  const name = tags['name:ko'] || tags.name;
  if (!name) return null;

  const catId = cuisineToCategory(tags.cuisine, tags.amenity);
  const seed = hashStr(name + lat.toFixed(4));
  const rating = Math.round((4.0 + (Math.abs(seed) % 10) / 10) * 10) / 10; // 4.0 ~ 4.9
  const reviews = 30 + (Math.abs(seed >> 3) % 470);
  const open = Math.abs(seed >> 5) % 5 !== 0; // 약 80% 영업 중

  return {
    id: String(el.id),
    name,
    lat,
    lng,
    category: catId,
    categoryLabel: categoryById(catId)?.label ?? '맛집',
    cuisine: tags.cuisine || '',
    rating,
    reviews,
    open,
    distance: distanceKm(origin.lat, origin.lng, lat, lng),
    photo: photoFor(catId, seed),
    address: tags['addr:full'] || tags['addr:street'] || '',
  };
}

const OVERPASS_ENDPOINTS = [
  'https://overpass-api.de/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
];

const OVERPASS_TIMEOUT_MS = 4000; // 이 시간 안에 응답 없으면 가상 데이터로 폴백

function fetchOverpass(url, body) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), OVERPASS_TIMEOUT_MS);
  return fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
    signal: controller.signal,
  })
    .then((res) => {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then((json) => json.elements || [])
    .finally(() => clearTimeout(timer));
}

async function queryOverpass(lat, lng, radiusMeters) {
  const q = `
    [out:json][timeout:8];
    (
      node["amenity"~"restaurant|cafe|fast_food"](around:${radiusMeters},${lat},${lng});
      way["amenity"~"restaurant|cafe|fast_food"](around:${radiusMeters},${lat},${lng});
    );
    out center 60;`;
  const body = 'data=' + encodeURIComponent(q);

  // 여러 엔드포인트에 동시 요청 → 가장 먼저 성공하는 응답 사용
  return Promise.any(OVERPASS_ENDPOINTS.map((url) => fetchOverpass(url, body)));
}

// ── 가상(폴백) 데이터 ────────────────────────────────────────────────
const MOCK_NAMES = {
  kr: ['진미평양냉면', '연남동 감나무집', '을지로 골뱅이', '광장시장 빈대떡', '북촌 손만두'],
  jp: ['오레노라멘', '스시 코우', '멘야 산다이메', '돈카츠 1번지', '우동 무사시'],
  cn: ['홍콩반점', '북경각', '란주반점', '사천루'],
  pz: ['잭슨피자', '핏제리아 오', '도우 앤 소스', '나폴리 키친'],
  ck: ['오빠닭', '치킨인더키친', '꼬꼬블랙', '교촌필방'],
  ws: ['더 스테이크 하우스', '비스트로 보나', '파스타 부오노', '브런치 가든'],
  ds: ['설빙 디저트', '카페 노티드', '미고우', '슈가하이'],
  cf: ['블루보틀', '앤트러사이트', '프릳츠 커피', '카페 온화'],
  sn: ['엽기떡볶이', '신전떡볶이', '국대떡볶이', '죠스떡볶이'],
  br: ['다운타우너', '버거조인트', '바스버거', '갓잇'],
};

function mockRestaurants(origin, cats, count = 18) {
  const useCats = cats.length ? cats : CATEGORIES.map((c) => c.id);
  const out = [];
  let i = 0;
  while (out.length < count && i < count * 3) {
    const catId = useCats[i % useCats.length];
    const names = MOCK_NAMES[catId] || MOCK_NAMES.kr;
    const name = names[Math.floor(i / useCats.length) % names.length] + (i >= useCats.length * names.length ? ' 2호점' : '');
    const seed = hashStr(name + i);
    // origin 주변 무작위 좌표 (반경 ~2km)
    const dLat = ((Math.abs(seed % 400) - 200) / 100000) * 1.4;
    const dLng = ((Math.abs((seed >> 4) % 400) - 200) / 100000) * 1.4;
    const lat = origin.lat + dLat;
    const lng = origin.lng + dLng;
    out.push({
      id: 'mock-' + i,
      name,
      lat,
      lng,
      category: catId,
      categoryLabel: categoryById(catId)?.label ?? '맛집',
      cuisine: '',
      rating: Math.round((4.0 + (Math.abs(seed) % 10) / 10) * 10) / 10,
      reviews: 30 + (Math.abs(seed >> 3) % 470),
      open: Math.abs(seed >> 5) % 5 !== 0,
      distance: distanceKm(origin.lat, origin.lng, lat, lng),
      photo: photoFor(catId, seed),
      address: '',
    });
    i++;
  }
  return out;
}

/**
 * 근처 맛집 가져오기.
 * @param {{lat:number,lng:number}} origin 선택된 위치
 * @param {object} opts { categories:string[], radiusKm, minRating, openOnly }
 * @returns {Promise<{list:array, source:'live'|'mock'}>}
 */
export async function fetchNearbyRestaurants(origin, opts = {}) {
  const { categories = [], radiusKm = 2, minRating = 0, openOnly = false } = opts;
  const radiusMeters = Math.round(radiusKm * 1000);

  let list;
  let source = 'live';
  try {
    const elements = await queryOverpass(origin.lat, origin.lng, radiusMeters);
    list = elements.map((el) => toRestaurant(el, origin)).filter(Boolean);
    if (list.length < 4) {
      // 결과가 너무 적으면 가상 데이터로 보강
      list = list.concat(mockRestaurants(origin, categories));
      source = 'mixed';
    }
  } catch (e) {
    console.warn('[FoodieRoulette] Overpass 실패, 가상 데이터 사용:', e.message);
    list = mockRestaurants(origin, categories);
    source = 'mock';
  }

  // 카테고리 필터 (선택된 카테고리에 해당하는 곳만)
  if (categories.length) {
    const filtered = list.filter((r) => categories.includes(r.category));
    if (filtered.length >= 4) list = filtered;
  }

  // 거리 / 평점 / 영업 필터
  list = list.filter((r) => r.distance <= radiusKm + 0.05);
  if (minRating > 0) list = list.filter((r) => r.rating >= minRating);
  if (openOnly) list = list.filter((r) => r.open);

  // 중복 이름 제거 + 거리순 정렬
  const seen = new Set();
  list = list.filter((r) => {
    if (seen.has(r.name)) return false;
    seen.add(r.name);
    return true;
  });
  list.sort((a, b) => a.distance - b.distance);

  // 결과가 비면 가상 데이터로 안전망
  if (list.length === 0) {
    list = mockRestaurants(origin, categories).slice(0, 12);
    source = 'mock';
  }

  return { list: list.slice(0, 24), source };
}
