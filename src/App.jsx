import { useState, useEffect } from 'react';
import { Header } from '@components/layout/Header';
import { Footer } from '@components/layout/Footer';
import { HeroSection } from '@components/sections/HeroSection';
import { CoreUnitSection } from '@components/sections/CoreUnitSection';
import { TopMatrixiansSection } from '@components/sections/TopMatrixiansSection';
import { LatestDeploymentsSection } from '@components/sections/LatestDeploymentsSection';
import { BoxAnimationSection } from '@components/sections/BoxAnimationSection';
import LoadingScreen from '@components/common/LoadingScreen';
import CustomCursor from '@components/common/CustomCursor';
import './App.css';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Smooth scroll to sections when clicking hash links
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash) {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);

    // Handle initial hash on load
    handleHashChange();

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const handleLoadComplete = () => {
    setIsLoading(false);
  };

  return (
    <>
      {isLoading && <LoadingScreen onLoadComplete={handleLoadComplete} />}
      {!isLoading && <CustomCursor />}
      <div className="app">
        <Header />
        <main>
          <HeroSection />
          <div className="main-content">
            <CoreUnitSection />
            <TopMatrixiansSection />
            <LatestDeploymentsSection />
            <BoxAnimationSection />
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
