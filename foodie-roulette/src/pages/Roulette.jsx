import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import TopBar from '../components/TopBar.jsx';
import BottomNav from '../components/BottomNav.jsx';
import Icon from '../components/Icon.jsx';

const WHEEL_COLORS = [
  '#ab3500', '#7c5638', '#00696d', '#ff6b35',
  '#fdcaa4', '#48dae0', '#eebd97', '#00aab0',
];
const SIZE = 640;

export default function Roulette() {
  const navigate = useNavigate();
  const { restaurants, winner, setWinner } = useApp();
  const canvasRef = useRef(null);
  const confettiRef = useRef(null);
  const rotationRef = useRef(0);
  const [transform, setTransform] = useState('rotate(0deg)');
  const [spinning, setSpinning] = useState(false);

  // 룰렛에는 최대 8개의 맛집을 올린다.
  const items = useMemo(() => restaurants.slice(0, 8), [restaurants]);
  const n = items.length;

  // 캔버스에 룰렛 그리기
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || n === 0) return;
    const ctx = canvas.getContext('2d');
    const cx = SIZE / 2;
    const arc = (2 * Math.PI) / n;
    ctx.clearRect(0, 0, SIZE, SIZE);

    items.forEach((item, i) => {
      const angle = i * arc;
      ctx.fillStyle = WHEEL_COLORS[i % WHEEL_COLORS.length];
      ctx.beginPath();
      ctx.moveTo(cx, cx);
      ctx.arc(cx, cx, cx, angle, angle + arc, false);
      ctx.lineTo(cx, cx);
      ctx.fill();

      // 라벨
      ctx.save();
      ctx.fillStyle = '#ffffff';
      ctx.translate(
        cx + Math.cos(angle + arc / 2) * (cx * 0.62),
        cx + Math.sin(angle + arc / 2) * (cx * 0.62)
      );
      ctx.rotate(angle + arc / 2 + Math.PI / 2);
      ctx.font = 'bold 26px "Nunito Sans", sans-serif';
      ctx.textAlign = 'center';
      const name = item.name;
      const display = name.length > 8 ? name.slice(0, 7) + '…' : name;
      ctx.fillText(display, 0, 0);
      ctx.restore();
    });
  }, [items, n]);

  const spin = () => {
    if (spinning || n === 0) return;
    setSpinning(true);
    setWinner(null);

    const extra = 3600 + Math.floor(Math.random() * 360);
    rotationRef.current += extra;
    setTransform(`rotate(${rotationRef.current}deg)`);

    setTimeout(() => {
      const R = rotationRef.current % 360;
      const segDeg = 360 / n;
      // 포인터는 상단(12시). 디자인 시안과 동일한 인덱스 계산.
      const idx = Math.floor(((360 - R + 270) % 360) / segDeg);
      setWinner(items[idx % n]);
      fireConfetti();
      setSpinning(false);
    }, 4600);
  };

  const fireConfetti = () => {
    const container = confettiRef.current;
    if (!container) return;
    const colors = ['#ab3500', '#7c5638', '#00696d', '#ff6b35', '#fdcaa4', '#48dae0'];
    for (let i = 0; i < 60; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = Math.random() * 100 + 'vw';
      piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      piece.style.animation = `confetti-fall ${Math.random() * 2.5 + 2}s linear forwards`;
      piece.style.animationDelay = Math.random() * 0.4 + 's';
      container.appendChild(piece);
      setTimeout(() => piece.remove(), 5500);
    }
  };

  const openDirections = () => {
    if (!winner) return;
    const url = `https://www.google.com/maps/dir/?api=1&destination=${winner.lat},${winner.lng}`;
    window.open(url, '_blank', 'noopener');
  };

  // 맛집이 없으면 안내
  if (n === 0) {
    return (
      <div className="w-full max-w-md mx-auto min-h-screen flex flex-col">
        <TopBar title="행운에 맡겨보세요!" showBack showMenu />
        <main className="flex-1 flex flex-col items-center justify-center px-container-margin text-center gap-6">
          <Icon name="casino" className="text-primary text-6xl" />
          <p className="text-body-lg text-on-surface-variant">
            먼저 맛집을 찾아주세요!
            <br />
            필터에서 조건을 골라보세요.
          </p>
          <button
            onClick={() => navigate('/filters')}
            className="bg-primary text-on-primary px-6 py-3 rounded-2xl font-label-lg shadow-md active:scale-95 transition-transform"
          >
            맛집 찾으러 가기
          </button>
        </main>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto min-h-screen flex flex-col">
      <TopBar title="행운에 맡겨보세요!" showBack showMenu />

      <main className="flex-grow flex flex-col items-center justify-center px-container-margin pt-20 pb-32 relative overflow-hidden">
        {/* 컨페티 */}
        <div ref={confettiRef} className="fixed inset-0 pointer-events-none z-[60]" />
        {/* 배경 장식 */}
        <div className="absolute top-1/4 -left-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-64 h-64 bg-secondary-container/20 rounded-full blur-3xl" />

        <div className="z-10 w-full flex flex-col items-center">
          {/* 헤더 */}
          <div className="text-center mb-8 bounce-in">
            <span className="inline-block bg-primary-container text-on-primary-container font-label-lg px-4 py-1 rounded-full mb-2">
              오늘의 메뉴 결정
            </span>
            <h2 className="font-quicksand text-headline-lg-mobile font-bold text-on-surface">
              {spinning ? '두구두구두구…' : '무엇을 먹을까 고민되나요?'}
            </h2>
          </div>

          {/* 룰렛 */}
          <div className="relative w-full aspect-square max-w-[320px]">
            {/* 포인터 */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-30 drop-shadow-md">
              <Icon name="arrow_drop_down" fill className="text-primary text-5xl" />
            </div>
            {/* 휠 */}
            <div className="w-full h-full rounded-full border-8 border-surface-container shadow-2xl overflow-hidden bg-white">
              <canvas
                ref={canvasRef}
                width={SIZE}
                height={SIZE}
                className="roulette-wheel w-full h-full"
                style={{ transform }}
              />
            </div>
            {/* 중앙 SPIN 버튼 */}
            <button
              onClick={spin}
              disabled={spinning}
              className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 w-24 h-24 rounded-full bg-primary text-white font-quicksand font-bold text-headline-md flex items-center justify-center shadow-[0_4px_15px_rgba(171,53,0,0.4)] active:scale-90 transition-all duration-300 border-4 border-surface-container-lowest ${
                spinning ? 'opacity-80' : 'hover:scale-105'
              }`}
            >
              SPIN
            </button>
          </div>

          {/* 결과 */}
          <div
            className={`mt-10 text-center transition-all duration-500 ${
              winner ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none'
            }`}
          >
            <p className="text-on-surface-variant font-label-lg uppercase tracking-widest mb-2">
              축하합니다! 오늘의 맛집은
            </p>
            <div className="bg-secondary-container p-6 rounded-2xl shadow-lg inline-block border-2 border-primary/10">
              <h3 className="font-quicksand font-bold text-secondary text-3xl">
                {winner?.name}
              </h3>
              {winner && (
                <p className="text-on-secondary-container text-body-md mt-1 flex items-center justify-center gap-2">
                  <Icon name="star" fill className="text-[16px]" />
                  {winner.rating.toFixed(1)}
                  <span>·</span>
                  {winner.distance < 1
                    ? `${Math.round(winner.distance * 1000)}m`
                    : `${winner.distance.toFixed(1)}km`}
                  <span>·</span>
                  {winner.categoryLabel}
                </p>
              )}
            </div>
            <div className="mt-5 flex gap-3 justify-center">
              <button
                onClick={openDirections}
                className="bg-primary text-on-primary px-6 py-3 rounded-xl font-label-lg flex items-center gap-2 shadow-md hover:opacity-90 active:scale-95 transition-all"
              >
                <Icon name="navigation" fill /> 길찾기
              </button>
              <button
                onClick={spin}
                className="bg-surface-container-high text-on-surface-variant px-6 py-3 rounded-xl font-label-lg flex items-center gap-2 hover:bg-surface-container-highest active:scale-95 transition-all"
              >
                <Icon name="refresh" /> 다시 돌리기
              </button>
            </div>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
