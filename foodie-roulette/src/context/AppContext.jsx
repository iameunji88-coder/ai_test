import { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

// 기본 위치: 서울 강남구 역삼동 (디자인 시안과 동일)
const DEFAULT_LOCATION = { lat: 37.5009, lng: 127.0364 };

export function AppProvider({ children }) {
  const [profile, setProfile] = useState({ mbti: null, birthdate: '' });
  const [location, setLocation] = useState(DEFAULT_LOCATION);
  const [locationLabel, setLocationLabel] = useState('서울특별시 강남구 역삼동');
  const [categories, setCategories] = useState(['kr']); // 선택된 음식 카테고리 id 들
  const [filters, setFilters] = useState({ radiusKm: 2, openOnly: false, minRating: 0 });
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [dataSource, setDataSource] = useState(null); // 'live' | 'mixed' | 'mock'
  const [winner, setWinner] = useState(null);

  const toggleCategory = (id) =>
    setCategories((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );

  const value = {
    profile,
    setProfile,
    location,
    setLocation,
    locationLabel,
    setLocationLabel,
    categories,
    setCategories,
    toggleCategory,
    filters,
    setFilters,
    restaurants,
    setRestaurants,
    loading,
    setLoading,
    dataSource,
    setDataSource,
    winner,
    setWinner,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
