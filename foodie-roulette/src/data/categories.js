// 음식 카테고리 정의 — 디자인의 칩 목록과 동일.
// osm: OpenStreetMap cuisine 태그 매칭 키워드 (근처 맛집 필터링에 사용)
export const CATEGORIES = [
  { id: 'kr', label: '한식', icon: 'rice_bowl', osm: ['korean', 'bibimbap', 'gimbap'] },
  { id: 'jp', label: '일식', icon: 'ramen_dining', osm: ['japanese', 'sushi', 'ramen', 'udon'] },
  { id: 'cn', label: '중식', icon: 'bakery_dining', osm: ['chinese', 'dim_sum'] },
  { id: 'pz', label: '피자', icon: 'local_pizza', osm: ['pizza', 'italian'] },
  { id: 'ck', label: '치킨', icon: 'flatware', osm: ['chicken', 'fried_chicken'] },
  { id: 'ws', label: '양식', icon: 'dinner_dining', osm: ['italian', 'french', 'steak_house', 'western', 'american'] },
  { id: 'ds', label: '디저트', icon: 'icecream', osm: ['dessert', 'ice_cream', 'cake', 'bakery'] },
  { id: 'cf', label: '카페', icon: 'local_cafe', osm: ['coffee_shop', 'cafe'] },
  { id: 'sn', label: '분식', icon: 'tapas', osm: ['tteokbokki', 'snack', 'street_food'] },
  { id: 'br', label: '버거', icon: 'lunch_dining', osm: ['burger', 'american', 'fast_food'] },
];

export const categoryById = (id) => CATEGORIES.find((c) => c.id === id);
