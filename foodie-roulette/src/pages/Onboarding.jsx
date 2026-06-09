import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import Icon from '../components/Icon.jsx';

const MBTIS = [
  'ISTJ', 'ISFJ', 'INFJ', 'INTJ',
  'ISTP', 'ISFP', 'INFP', 'INTP',
  'ESTP', 'ESFP', 'ENFP', 'ENTP',
  'ESTJ', 'ESFJ', 'ENFJ', 'ENTJ',
];

export default function Onboarding() {
  const navigate = useNavigate();
  const { profile, setProfile } = useApp();
  const [mbti, setMbti] = useState(profile.mbti);
  const [birthdate, setBirthdate] = useState(profile.birthdate);
  const [error, setError] = useState('');

  const handleNext = () => {
    if (!mbti || !birthdate) {
      setError('MBTI와 생년월일을 모두 입력해 주세요! :)');
      return;
    }
    setProfile({ mbti, birthdate });
    navigate('/filters');
  };

  return (
    <div className="w-full max-w-md flex-1 flex flex-col min-h-screen">
      {/* 헤더 */}
      <header className="w-full h-16 flex items-center px-gutter shrink-0">
        <button
          onClick={() => navigate(-1)}
          className="w-10 h-10 flex items-center justify-center rounded-full text-primary active:scale-95 transition-transform"
        >
          <Icon name="arrow_back" />
        </button>
      </header>

      <main className="flex-1 flex flex-col px-container-margin pb-32">
        {/* 타이틀 */}
        <div className="mt-lg mb-xl bounce-in">
          <h1 className="font-quicksand text-headline-lg-mobile font-bold text-primary mb-sm">
            나에 대해 알려주세요!
          </h1>
          <p className="text-body-md text-on-surface-variant">
            당신의 취향을 분석해 맛있는 메뉴를 추천해 드릴게요.
          </p>
        </div>

        {/* 진행 인디케이터 */}
        <div className="flex gap-2 mb-xl bounce-in" style={{ animationDelay: '0.1s' }}>
          <div className="h-2 flex-1 rounded-full bg-primary" />
          <div className="h-2 flex-1 rounded-full bg-secondary-fixed" />
          <div className="h-2 flex-1 rounded-full bg-secondary-fixed" />
        </div>

        <section className="flex-1 space-y-xl bounce-in" style={{ animationDelay: '0.2s' }}>
          {/* MBTI 선택 */}
          <div className="space-y-md">
            <div className="flex items-center gap-2">
              <Icon name="psychology" className="text-primary" />
              <label className="font-label-lg text-label-lg text-on-surface">MBTI 성격 유형</label>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {MBTIS.map((type) => {
                const active = mbti === type;
                return (
                  <button
                    key={type}
                    onClick={() => setMbti(type)}
                    className={`h-14 rounded-xl border flex items-center justify-center transition-all duration-300 ease-bouncy active:scale-95 ${
                      active
                        ? 'bg-primary-fixed border-primary outline outline-[3px] outline-primary scale-105'
                        : 'bg-surface-container-lowest border-outline-variant hover:bg-primary-fixed'
                    }`}
                  >
                    <span className="font-label-lg text-label-lg text-primary">{type}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 생년월일 */}
          <div className="space-y-md">
            <div className="flex items-center gap-2">
              <Icon name="cake" className="text-primary" />
              <label className="font-label-lg text-label-lg text-on-surface">생년월일</label>
            </div>
            <div className="relative">
              <input
                type="date"
                value={birthdate}
                onChange={(e) => setBirthdate(e.target.value)}
                className="w-full bg-surface-container-lowest border border-outline-variant rounded-2xl h-16 px-gutter text-body-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all cursor-pointer"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <Icon name="calendar_month" className="text-on-surface-variant" />
              </div>
            </div>
            <p className="text-label-md text-on-surface-variant italic px-1">
              * 연령대에 맞는 맛집을 선별하는 데 사용됩니다.
            </p>
          </div>

          {/* 장식 이미지 */}
          <div className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-sm mt-xl bg-gradient-to-br from-primary-fixed via-secondary-fixed to-tertiary-fixed-dim">
            <img
              src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=600&q=70"
              alt="맛있는 음식 일러스트"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            <div className="absolute bottom-3 left-4 text-on-primary font-quicksand font-bold text-lg drop-shadow">
              오늘 뭐 먹지? 🍽️
            </div>
          </div>
        </section>
      </main>

      {/* 하단 고정 버튼 */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md p-gutter bg-surface/80 backdrop-blur-md z-50 rounded-t-3xl">
        {error && (
          <p className="text-error text-label-lg text-center mb-2 bounce-in">{error}</p>
        )}
        <button
          onClick={handleNext}
          className="w-full bg-primary text-on-primary font-quicksand text-headline-md font-semibold h-16 rounded-2xl shadow-[0_8px_20px_rgba(171,53,0,0.3)] active:scale-95 transition-transform flex items-center justify-center gap-2 hover:bg-primary-container hover:text-on-primary-container duration-300"
        >
          <span>다음으로</span>
          <Icon name="arrow_forward" />
        </button>
      </div>
    </div>
  );
}
