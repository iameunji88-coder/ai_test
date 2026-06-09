import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import TopBar from '../components/TopBar.jsx';
import BottomNav from '../components/BottomNav.jsx';
import Icon from '../components/Icon.jsx';
import { categoryById } from '../data/categories.js';

const CARD_GRADIENTS = [
  'from-primary-container to-primary',
  'from-tertiary-container to-tertiary',
  'from-secondary-fixed-dim to-secondary',
  'from-primary-fixed-dim to-primary-container',
];

function RestaurantCard({ r, tall, index }) {
  return (
    <div className="space-y-sm">
      <div className="relative rounded-[24px] overflow-hidden bg-surface-container-lowest shadow-[0_8px_20px_rgba(171,53,0,0.08)] group cursor-pointer active:scale-95 transition-transform duration-300 ease-bouncy">
        <div className={`relative w-full ${tall ? 'h-56' : 'h-48'}`}>
          <div
            className={`absolute inset-0 bg-gradient-to-br ${
              CARD_GRADIENTS[index % CARD_GRADIENTS.length]
            } flex items-center justify-center`}
          >
            <Icon
              name={categoryById(r.category)?.icon || 'restaurant'}
              fill
              className="text-white/80 text-5xl"
            />
          </div>
          <img
            src={r.photo}
            alt={r.name}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            onError={(e) => {
              e.currentTarget.style.opacity = 0;
            }}
          />
          {/* 영업 배지 */}
          {r.open && (
            <div className="absolute top-sm left-sm bg-tertiary-container text-on-tertiary-container px-2 py-1 rounded-full text-label-md font-semibold shadow-sm">
              영업 중
            </div>
          )}
          {/* 평점 배지 */}
          <div className="absolute top-sm right-sm bg-surface/90 backdrop-blur-sm text-on-surface px-2 py-1 rounded-full text-label-md font-bold flex items-center gap-1 shadow-sm">
            <Icon name="star" fill className="text-[14px] text-secondary" />
            {r.rating.toFixed(1)}
          </div>
        </div>
      </div>
      <div className="px-xs">
        <div className="flex items-center justify-between gap-1">
          <h3 className="font-quicksand text-[18px] font-semibold text-on-surface leading-tight truncate">
            {r.name}
          </h3>
        </div>
        <p className="text-label-md text-on-surface-variant flex items-center gap-1">
          <Icon name="distance" className="text-[14px]" />
          {r.distance < 1
            ? `${Math.round(r.distance * 1000)} m`
            : `${r.distance.toFixed(1)} km`}
          <span className="mx-1">·</span>
          {r.categoryLabel}
        </p>
      </div>
    </div>
  );
}

export default function Results() {
  const navigate = useNavigate();
  const { restaurants, dataSource, loading } = useApp();

  // 필터를 거치지 않고 직접 들어온 경우 안내
  useEffect(() => {
    if (!loading && restaurants.length === 0) {
      // 결과 없음 상태 그대로 표시
    }
  }, [loading, restaurants.length]);

  // 2열 스태거드 배치를 위해 좌/우 컬럼으로 분배
  const left = restaurants.filter((_, i) => i % 2 === 0);
  const right = restaurants.filter((_, i) => i % 2 === 1);

  return (
    <div className="w-full max-w-md mx-auto min-h-screen flex flex-col">
      <TopBar title="FoodieRoulette" showBack showMenu />

      <main className="flex-1 px-container-margin pt-24 pb-44">
        <div className="flex justify-between items-end mb-lg">
          <div>
            <h2 className="font-quicksand text-headline-lg-mobile font-bold text-on-background">
              Top Picks for You
            </h2>
            <p className="text-body-md text-on-surface-variant opacity-80">
              취향과 거리 기반 추천
              {dataSource === 'mock' && ' · (예시 데이터)'}
              {dataSource === 'mixed' && ' · (실제+예시)'}
            </p>
          </div>
          <Icon name="restaurant" fill className="text-primary-container text-4xl" />
        </div>

        {restaurants.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <Icon name="sentiment_dissatisfied" className="text-on-surface-variant text-6xl mb-4" />
            <p className="text-body-lg text-on-surface-variant mb-6">
              조건에 맞는 맛집이 없어요.
              <br />
              필터를 조정해 다시 찾아보세요!
            </p>
            <button
              onClick={() => navigate('/filters')}
              className="bg-primary text-on-primary px-6 py-3 rounded-2xl font-label-lg shadow-md active:scale-95 transition-transform"
            >
              필터로 돌아가기
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-md items-start">
            <div className="space-y-md">
              {left.map((r, i) => (
                <RestaurantCard key={r.id} r={r} tall={i % 2 === 1} index={i * 2} />
              ))}
            </div>
            <div className="space-y-md mt-6">
              {right.map((r, i) => (
                <RestaurantCard key={r.id} r={r} tall={i % 2 === 0} index={i * 2 + 1} />
              ))}
            </div>
          </div>
        )}
      </main>

      {/* 룰렛 FAB */}
      {restaurants.length > 0 && (
        <div className="fixed bottom-28 left-0 w-full flex justify-center z-40 pointer-events-none">
          <button
            onClick={() => navigate('/roulette')}
            className="pointer-events-auto bg-primary text-on-primary font-quicksand text-headline-md font-semibold px-lg py-md rounded-full shadow-[0_8px_20px_rgba(171,53,0,0.3),0_0_15px_rgba(171,53,0,0.2)] flex items-center gap-3 active:scale-90 transition-all duration-300 ease-bouncy hover:-translate-y-1"
          >
            <Icon name="casino" fill />
            룰렛을 돌려보세요!
          </button>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
