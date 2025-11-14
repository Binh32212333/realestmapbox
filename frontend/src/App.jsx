import { Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Home from './pages/Home.jsx';
import PropertyDetail from './pages/PropertyDetail.jsx';
import Favorites from './pages/Favorites.jsx';
import Comparison from './pages/Comparison.jsx';
import NeighborhoodAnalytics from './pages/NeighborhoodAnalytics.jsx';
import AppHeader from './components/AppHeader.jsx';

function App() {
  return (
    <div className="app-shell">
      <AppHeader />
      <main className="app-main">
        <Suspense fallback={<div className="app-loading">Loading...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/properties/:id" element={<PropertyDetail />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/compare" element={<Comparison />} />
            <Route path="/neighborhoods/:name" element={<NeighborhoodAnalytics />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}

export default App;
