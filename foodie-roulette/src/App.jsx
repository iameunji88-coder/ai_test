import { Routes, Route, Navigate } from 'react-router-dom';
import Onboarding from './pages/Onboarding.jsx';
import Filters from './pages/Filters.jsx';
import Results from './pages/Results.jsx';
import Roulette from './pages/Roulette.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col items-center">
      <Routes>
        <Route path="/" element={<Navigate to="/onboarding" replace />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/filters" element={<Filters />} />
        <Route path="/results" element={<Results />} />
        <Route path="/roulette" element={<Roulette />} />
        <Route path="*" element={<Navigate to="/onboarding" replace />} />
      </Routes>
    </div>
  );
}
