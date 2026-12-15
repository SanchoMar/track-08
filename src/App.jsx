import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ReleaseDetailPage from './pages/ReleaseDetailPage';
import StudioPage from './pages/StudioPage';
import ContactPage from './pages/ContactPage';
import { synthEngine } from './utils/synthEngine';

export default function App() {
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleToggleTrack = (release) => {
    if (currentTrack?.slug === release.slug && isPlaying) {
      synthEngine.stop();
      setIsPlaying(false);
    } else {
      setCurrentTrack(release);
      synthEngine.playRelease(release);
      setIsPlaying(true);
    }
  };

  const handleStopTrack = () => {
    synthEngine.stop();
    setIsPlaying(false);
    setCurrentTrack(null);
  };

  useEffect(() => {
    return () => synthEngine.stopImmediate();
  }, []);

  return (
    <BrowserRouter>
      <Layout
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        onToggleTrack={handleToggleTrack}
        onStopTrack={handleStopTrack}
      >
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                currentTrack={currentTrack}
                isPlaying={isPlaying}
                onToggleTrack={handleToggleTrack}
              />
            }
          />
          <Route
            path="/catalog"
            element={
              <CatalogPage
                currentTrack={currentTrack}
                isPlaying={isPlaying}
                onToggleTrack={handleToggleTrack}
              />
            }
          />
          <Route
            path="/release/:slug"
            element={
              <ReleaseDetailPage
                currentTrack={currentTrack}
                isPlaying={isPlaying}
                onToggleTrack={handleToggleTrack}
              />
            }
          />
          <Route path="/studio" element={<StudioPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}