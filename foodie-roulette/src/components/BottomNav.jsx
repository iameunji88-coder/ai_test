import { NavLink } from 'react-router-dom';
import Icon from './Icon.jsx';

const ITEMS = [
  { to: '/filters', icon: 'filter_list', label: 'Filters' },
  { to: '/results', icon: 'restaurant_menu', label: 'Results' },
  { to: '/roulette', icon: 'casino', label: 'Spin' },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 rounded-t-xl backdrop-blur-md bg-surface/80 shadow-[0_-8px_20px_rgba(171,53,0,0.05)]">
      <div className="flex justify-around items-center px-4 pb-4 pt-2 max-w-md mx-auto">
        <NavLink
          to="/onboarding"
          className="flex flex-col items-center justify-center text-on-surface-variant px-4 py-1.5 rounded-xl hover:bg-surface-container-high transition-colors active:scale-110 duration-300"
        >
          <Icon name="explore" />
          <span className="font-label-md text-label-md">Discover</span>
        </NavLink>
        {ITEMS.map((it) => (
          <NavLink
            key={it.to}
            to={it.to}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center px-4 py-1.5 rounded-xl active:scale-110 duration-300 transition-all ${
                isActive
                  ? 'bg-primary-container text-on-primary-container shadow-sm'
                  : 'text-on-surface-variant hover:bg-surface-container-high'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon name={it.icon} fill={isActive} />
                <span className="font-label-md text-label-md">{it.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
