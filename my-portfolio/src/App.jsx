import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import TiltedCard from './components/TiltedCard';
import './components/Navbar.css';

function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = () => {
    const totalScroll = document.documentElement.scrollTop;
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scroll = windowHeight > 0 ? (totalScroll / windowHeight) * 100 : 0;
    setScrollProgress(scroll);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div className="scrollable-content">
        <main className="main-content">
          {/* --- HERO SECTION --- */}
          <section className="hero-section">
            <TiltedCard
              imageSrc="/edited.jpg"
              altText="Portfolio hero image"
              containerHeight="130vh"
              containerWidth="110vw"
              imageHeight="130vh"
              imageWidth="110vw"
              rotateAmplitude={4}
              scaleOnHover={1.03}
              showMobileWarning={false}
              showTooltip={true}
            />
          </section>
          {/* -------------------- */}

          <div style={{ height: '150vh' }}></div>
          <p>This is the end of the content.</p>
        </main>
      </div>

      <div className="page-frame">
        <Navbar scrollProgress={scrollProgress} />
        <div className="frame-horizontal-separator"></div>
        <button className="frame-signin-btn">CONTACT ME</button>
      </div>
    </>
  );
}

export default App;