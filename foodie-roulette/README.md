# 🍽️ FoodieRoulette

오늘 뭐 먹지? 고민을 룰렛으로 끝내주는 맛집 추천 앱.

지도에서 위치를 고르고 · MBTI/생년월일로 취향을 입력하고 · 좋아하는 음식 종류를 여러 개 선택하면 · 근처 맛집을 가져와 룰렛으로 메뉴를 정해줍니다.

## 화면 흐름

1. **온보딩** — MBTI 16종 + 생년월일 입력
2. **필터** — 지도로 위치 선택(중앙 핀 + 장소 검색 + 내 위치) · 음식 카테고리 다중 선택 · 거리/영업/평점 필터
3. **결과** — 근처 맛집 스태거드 카드 그리드
4. **룰렛** — 캔버스 룰렛을 돌려 오늘의 맛집 결정 → 길찾기

## 기술

- **React 18 + Vite**
- **Tailwind CSS** — Stitch 디자인 시스템(Appetite Spin) 토큰 그대로 적용
- **React Router** — 4개 화면 라우팅 + 하단 탭
- **Leaflet + OpenStreetMap (CARTO 타일)** — 지도, API 키 불필요
- **Overpass API** — 실제 근처 식당 데이터 (실패 시 가상 데이터로 자동 폴백)
- **Nominatim** — 주소 검색 / 역지오코딩
- **Canvas** — 룰렛 휠 + 컨페티 애니메이션

> 외부 API 키가 전혀 필요 없습니다. 모두 무료 오픈소스 서비스를 사용합니다.

## 실행

```bash
npm install
npm run dev
```

브라우저에서 http://localhost:5173 으로 접속하세요.

## 빌드

```bash
npm run build
npm run preview
```

## 데이터 소스 교체

`src/data/restaurants.js` 의 `fetchNearbyRestaurants` 만 바꾸면
카카오/네이버 등 실제 맛집 API로 손쉽게 교체할 수 있습니다.
