import { useNavigate } from 'react-router-dom';
import Icon from './Icon.jsx';

export default function TopBar({ title = 'FoodieRoulette', showBack = true, showMenu = false }) {
  const navigate = useNavigate();
  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-surface/80 shadow-[0_8px_20px_rgba(171,53,0,0.1)]">
      <div className="flex items-center justify-between px-gutter h-16 w-full max-w-md mx-auto">
        {showBack ? (
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 flex items-center justify-center rounded-full text-primary active:scale-95 transition-transform"
          >
            <Icon name="arrow_back" />
          </button>
        ) : (
          <div className="w-10" />
        )}
        <h1 className="font-headline-md text-headline-md font-bold text-primary font-quicksand">
          {title}
        </h1>
        {showMenu ? (
          <button className="w-10 h-10 flex items-center justify-center rounded-full text-primary active:scale-95 transition-transform">
            <Icon name="more_vert" />
          </button>
        ) : (
          <div className="w-10" />
        )}
      </div>
    </header>
  );
}
