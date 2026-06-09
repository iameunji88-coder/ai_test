<div align="center">

# 🍽️ FoodieRoulette

### 오늘 뭐 먹지? 고민은 룰렛에 맡기세요!

지도에서 위치를 고르고 · MBTI와 생년월일로 취향을 입력하고 · 좋아하는 음식 종류를 여러 개 선택하면<br/>
**근처 맛집**을 가져와 **룰렛**으로 오늘의 메뉴를 정해주는 모바일 웹앱입니다.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38B2AC?logo=tailwindcss&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-1.9-199900?logo=leaflet&logoColor=white)
![No API Key](https://img.shields.io/badge/API_Key-불필요-success)

</div>

---

## ✨ 주요 기능

| | 기능 | 설명 |
|---|------|------|
| 🗺️ | **지도로 위치 선택** | Leaflet 지도를 움직여 중앙 핀으로 위치 지정. 장소 검색·내 위치(GPS)·실시간 주소 표시 |
| 🧠 | **취향 입력** | MBTI 16종 + 생년월일로 연령·성향 기반 추천 |
| 🍕 | **음식 종류 다중 선택** | 한식·일식·중식·피자·치킨·양식·디저트·카페·분식·버거 중 여러 개 체크 |
| 🎯 | **세부 필터** | 거리 슬라이더(500m~5km), 영업 중인 곳만, 평점 4.0 이상 |
| 📍 | **근처 맛집 탐색** | 선택한 위치 주변의 **실제 식당**을 불러와 카드로 표시 |
| 🎰 | **룰렛 돌리기** | 후보 맛집으로 룰렛을 구성, 돌려서 당첨 → 컨페티 🎉 → 길찾기 연결 |

## 📱 화면 흐름

```
온보딩              필터                결과               룰렛
(MBTI·생일)  ──▶   (지도·카테고리   ──▶   (근처 맛집     ──▶   (휠 돌리기·
                    ·거리·필터)            카드 그리드)         당첨·길찾기)
```

1. **온보딩** — MBTI 성격 유형 카드 + 생년월일 입력
2. **필터** — 지도로 위치 선택, 음식 카테고리 중복 선택, 거리/영업/평점 필터 → `맛집 찾기`
3. **결과** — 취향·거리 기반 맛집을 사진·평점·거리·영업 배지와 함께 2열 스태거드 그리드로 표시
4. **룰렛** — 캔버스 룰렛을 돌려 오늘의 맛집 결정 → `길찾기` / `다시 돌리기`

## 🛠️ 기술 스택

- **React 18 + Vite 5** — 빠른 개발 서버 & 번들링
- **React Router 6** — 4개 화면 라우팅 + 하단 탭 내비게이션
- **Tailwind CSS 3** — Stitch **‘Appetite Spin’** 디자인 시스템 토큰을 그대로 이식
  (비타민 오렌지 팔레트 · Quicksand/Nunito Sans · 24px 라운드 · 바운시 모션 · 글래스모피즘)
- **Leaflet + react-leaflet** — 지도 (CARTO Voyager 타일)
- **HTML Canvas** — 룰렛 휠 + 컨페티 애니메이션
- **Context API** — 화면 간 상태(취향·위치·필터·결과·당첨) 공유

### 🔑 API 키가 필요 없습니다

| 용도 | 서비스 | 비고 |
|------|--------|------|
| 지도 타일 | OpenStreetMap (CARTO) | 무료 |
| 근처 식당 데이터 | **Overpass API** | 무료, 실패 시 가상 데이터 자동 폴백 |
| 주소 검색 / 역지오코딩 | **Nominatim** | 무료 |

> Overpass 응답이 4초 내에 오지 않으면 자동으로 **가상 맛집 데이터**로 전환되어 화면이 항상 채워집니다.

## 🚀 시작하기

### 요구 사항
- Node.js 18 이상

### 설치 & 실행

```bash
git clone https://github.com/iameunji88-coder/ai_test.git
cd ai_test/foodie-roulette
npm install
npm run dev
```

브라우저에서 **http://localhost:5173** 으로 접속하세요. (모바일 화면 비율에 최적화)

### 프로덕션 빌드

```bash
cd foodie-roulette
npm run build     # dist/ 생성
npm run preview   # 빌드 결과 미리보기
```

## 📂 저장소 구조

```
ai_test/                        # 저장소 루트
├─ README.md                    # 바로 이 문서
├─ stitch_mbti.zip              # 원본 디자인 시안 (Google Stitch)
└─ foodie-roulette/             # 🍽️ React 앱
   ├─ index.html                # 폰트(Quicksand·Nunito Sans·Material Symbols) 로드
   ├─ tailwind.config.js        # 디자인 시스템 토큰 (색상·타이포·간격)
   ├─ vite.config.js
   └─ src/
      ├─ main.jsx               # 진입점 (Router·Provider·Leaflet 아이콘 설정)
      ├─ App.jsx                # 라우트 정의
      ├─ index.css              # Tailwind + 커스텀 애니메이션(바운스·컨페티·슬라이더)
      ├─ context/
      │   └─ AppContext.jsx     # 전역 상태 (취향·위치·카테고리·필터·결과·당첨)
      ├─ data/
      │   ├─ categories.js      # 음식 10종 + OSM cuisine 매핑
      │   ├─ geo.js             # Nominatim 검색 / 역지오코딩
      │   └─ restaurants.js     # Overpass 실데이터 + 가상 폴백 + 거리/평점 필터
      ├─ components/
      │   ├─ TopBar.jsx         # 상단 앱바
      │   ├─ BottomNav.jsx      # 하단 탭 (Discover·Filters·Results·Spin)
      │   ├─ LocationMap.jsx    # Leaflet 지도 + 중앙 핀 + 내 위치
      │   └─ Icon.jsx           # Material Symbols 래퍼
      └─ pages/
          ├─ Onboarding.jsx     # MBTI + 생년월일
          ├─ Filters.jsx        # 지도·카테고리·거리·필터
          ├─ Results.jsx        # 맛집 카드 그리드
          └─ Roulette.jsx       # 캔버스 룰렛
```

## 🔧 커스터마이징

### 맛집 데이터 소스 교체 (카카오/네이버 등)

데이터 로직은 한 곳에 모여 있어 교체가 쉽습니다.
[`foodie-roulette/src/data/restaurants.js`](foodie-roulette/src/data/restaurants.js)의
`fetchNearbyRestaurants` 함수만 원하는 API 호출로 바꾸고 아래 형태의 객체 배열을 반환하면 됩니다.

```js
{
  id, name, lat, lng,
  category,        // categories.js 의 id (예: 'kr')
  categoryLabel,   // '한식'
  rating,          // 4.0 ~ 4.9
  open,            // 영업 중 여부
  distance,        // km
  photo,           // 이미지 URL
}
```

### 검색 대기 시간 조절
`restaurants.js`의 `OVERPASS_TIMEOUT_MS`(기본 4000ms)를 조절하세요.

### 음식 카테고리 추가/수정
[`foodie-roulette/src/data/categories.js`](foodie-roulette/src/data/categories.js)에서
항목을 추가하면 필터 칩과 룰렛에 자동 반영됩니다.

## 🎨 디자인

Google Stitch의 **‘Appetite Spin’** 디자인 시스템을 기반으로 합니다.
식욕을 돋우는 비타민 오렌지를 메인 컬러로, 둥근 모서리와 ‘말랑한(bouncy)’ 인터랙션으로
“오늘 뭐 먹지?”의 고민을 즐거운 게임처럼 풀어내는 것을 목표로 했습니다.
원본 시안은 [`stitch_mbti.zip`](stitch_mbti.zip)에 들어 있습니다.

## 📄 라이선스

개인 학습/실험용 프로젝트입니다.

<div align="center">
<sub>Made with 🧡 &nbsp;·&nbsp; 오늘도 맛있는 한 끼 되세요!</sub>
</div>
