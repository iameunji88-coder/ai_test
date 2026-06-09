import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import TopBar from '../components/TopBar.jsx';
import BottomNav from '../components/BottomNav.jsx';
import LocationMap from '../components/LocationMap.jsx';
import Icon from '../components/Icon.jsx';
import { CATEGORIES } from '../data/categories.js';
import { reverseGeocode, searchPlace } from '../data/geo.js';
import { fetchNearbyRestaurants } from '../data/restaurants.js';

export default function Filters() {
  const navigate = useNavigate();
  const {
    location,
    setLocation,
    locationLabel,
    setLocationLabel,
    categories,
    toggleCategory,
    filters,
    setFilters,
    setRestaurants,
    setDataSource,
    setLoading,
    loading,
  } = useApp();

  const [query, setQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const geocodeTimer = useRef(null);

  // 지도 이동 → 위치 갱신 + 역지오코딩 (디바운스)
  const handleMove = (coords) => {
    setLocation(coords);
    if (geocodeTimer.current) clearTimeout(geocodeTimer.current);
    geocodeTimer.current = setTimeout(async () => {
      const label = await reverseGeocode(coords.lat, coords.lng);
      if (label) setLocationLabel(label);
    }, 600);
  };

  useEffect(() => () => geocodeTimer.current && clearTimeout(geocodeTimer.current), []);

  const handleLocateMe = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => handleMove({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => alert('위치 권한을 허용해 주세요.'),
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setSearching(true);
    const results = await searchPlace(query.trim());
    setSearchResults(results);
    setSearching(false);
  };

  const pickSearchResult = (r) => {
    setLocation({ lat: r.lat, lng: r.lng });
    setLocationLabel(r.label.split(',').slice(0, 2).join(' '));
    setSearchResults([]);
    setQuery('');
  };

  const handleFind = async () => {
    setLoading(true);
    const { list, source } = await fetchNearbyRestaurants(location, {
      categories,
      radiusKm: filters.radiusKm,
      minRating: filters.minRating,
      openOnly: filters.openOnly,
    });
    setRestaurants(list);
    setDataSource(source);
    setLoading(false);
    navigate('/results');
  };

  const distancePct = ((filters.radiusKm - 0.5) / (5 - 0.5)) * 100;

  return (
    <div className="w-full max-w-md mx-auto pb-40">
      <TopBar title="FoodieRoulette" showBack />

      <main className="pt-16">
        {/* 지도 */}
        <LocationMap
          location={location}
          label={locationLabel}
          onMove={handleMove}
          onLocateMe={handleLocateMe}
        />

        {/* 위치 검색 */}
        <div className="px-gutter -mt-5 relative z-[1100]">
          <form onSubmit={handleSearch} className="relative">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="지역·동네·장소 검색 (예: 강남역)"
              className="w-full bg-surface-container-lowest border border-outline-variant rounded-full h-12 pl-12 pr-4 text-body-md shadow-md focus:ring-2 focus:ring-primary outline-none"
            />
            <Icon
              name="search"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant"
            />
          </form>
          {(searching || searchResults.length > 0) && (
            <div className="mt-2 bg-surface-container-lowest rounded-2xl shadow-lg border border-outline-variant/30 overflow-hidden">
              {searching && (
                <div className="px-4 py-3 text-on-surface-variant text-body-md">검색 중…</div>
              )}
              {searchResults.map((r, i) => (
                <button
                  key={i}
                  onClick={() => pickSearchResult(r)}
                  className="w-full text-left px-4 py-3 hover:bg-surface-container-high transition-colors flex items-center gap-2 border-b border-outline-variant/10 last:border-0"
                >
                  <Icon name="place" className="text-primary text-base shrink-0" />
                  <span className="text-body-md truncate">{r.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 필터 본문 */}
        <section className="px-gutter pt-8">
          <div className="mb-8">
            <h2 className="font-quicksand text-headline-lg-mobile font-bold text-on-surface mb-2">
              어떤 음식이 당기시나요?
            </h2>
            <p className="text-body-md text-on-surface-variant">
              원하시는 카테고리를 중복 선택해 보세요.
            </p>
          </div>

          {/* 카테고리 칩 */}
          <div className="flex flex-wrap gap-3">
            {CATEGORIES.map((cat) => {
              const active = categories.includes(cat.id);
              return (
                <button
                  key={cat.id}
                  onClick={() => toggleCategory(cat.id)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-full transition-all duration-300 ease-bouncy ${
                    active
                      ? 'bg-primary text-on-primary scale-105 shadow-[0_4px_12px_rgba(171,53,0,0.2)]'
                      : 'bg-secondary-fixed text-on-secondary-fixed-variant hover:bg-secondary-container'
                  }`}
                >
                  <Icon name={cat.icon} className="text-[20px]" />
                  <span className="font-label-lg whitespace-nowrap">{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* 거리 설정 */}
          <div className="mt-8 space-y-6">
            <div>
              <h3 className="font-label-lg text-label-lg text-primary mb-4">거리 설정</h3>
              <div className="relative px-1">
                <input
                  type="range"
                  min="0.5"
                  max="5"
                  step="0.5"
                  value={filters.radiusKm}
                  onChange={(e) =>
                    setFilters((f) => ({ ...f, radiusKm: parseFloat(e.target.value) }))
                  }
                  className="w-full appearance-none bg-transparent cursor-pointer slider"
                  style={{
                    background: `linear-gradient(to right, #ff6b35 ${distancePct}%, #e6e6ff ${distancePct}%)`,
                    height: '8px',
                    borderRadius: '9999px',
                  }}
                />
              </div>
              <div className="flex justify-between mt-3 font-label-md text-label-md text-on-surface-variant">
                <span>500m</span>
                <span className="text-primary font-bold">
                  {filters.radiusKm < 1
                    ? `${filters.radiusKm * 1000}m 이내`
                    : `${filters.radiusKm}km 이내`}
                </span>
                <span>5km+</span>
              </div>
            </div>

            {/* 토글 필터 */}
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setFilters((f) => ({ ...f, openOnly: !f.openOnly }))}
                className={`p-4 rounded-xl border flex flex-col gap-2 text-left transition-all ${
                  filters.openOnly
                    ? 'bg-primary-fixed border-primary'
                    : 'bg-surface-container-low border-outline-variant/20 hover:bg-surface-container-high'
                }`}
              >
                <Icon name="schedule" className="text-secondary" fill={filters.openOnly} />
                <span className="font-label-lg text-on-surface">영업 중인 곳만</span>
              </button>
              <button
                onClick={() =>
                  setFilters((f) => ({ ...f, minRating: f.minRating >= 4 ? 0 : 4 }))
                }
                className={`p-4 rounded-xl border flex flex-col gap-2 text-left transition-all ${
                  filters.minRating >= 4
                    ? 'bg-primary-fixed border-primary'
                    : 'bg-surface-container-low border-outline-variant/20 hover:bg-surface-container-high'
                }`}
              >
                <Icon name="star" className="text-secondary" fill={filters.minRating >= 4} />
                <span className="font-label-lg text-on-surface">평점 4.0 이상</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* 맛집 찾기 버튼 */}
      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 w-full px-gutter z-40 max-w-md">
        <button
          onClick={handleFind}
          disabled={loading || categories.length === 0}
          className="w-full bg-primary py-4 rounded-2xl shadow-[0_8px_20px_rgba(171,53,0,0.3)] text-on-primary font-quicksand text-headline-md font-semibold active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {loading ? (
            <>
              <Icon name="progress_activity" className="animate-spin" />
              <span>찾는 중…</span>
            </>
          ) : (
            <>
              <span>맛집 찾기</span>
              <Icon name="search" fill />
            </>
          )}
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
