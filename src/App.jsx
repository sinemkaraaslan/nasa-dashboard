import React, { useState, useEffect } from 'react';
import './App.css';

const NASA_API_KEY = 'DEMO_KEY'; // get your own key (api.nasa.gov)

function App() {
  const [apod, setApod] = useState(null);
  const [asteroids, setAsteroids] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('apod');

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      // APOD - Astronomy Picture of the Day
      const apodRes = await fetch(
        `https://api.nasa.gov/planetary/apod?api_key=${NASA_API_KEY}`
      );
      const apodData = await apodRes.json();
      setApod(apodData);

      // NeoWs - Near Earth Objects
      const today = new Date().toISOString().split('T')[0];
      const neoRes = await fetch(
        `https://api.nasa.gov/neo/rest/v1/feed?start_date=${today}&end_date=${today}&api_key=${NASA_API_KEY}`
      );
      const neoData = await neoRes.json();
      const allAsteroids = Object.values(neoData.near_earth_objects).flat();
      setAsteroids(allAsteroids.slice(0, 8));

      // Mars section uses static content (API is down)

    } catch (error) {
      console.error('API Error:', error);
    }
    setLoading(false);
  };

  const formatDistance = (km) => {
    const num = parseFloat(km);
    if (num > 1000000) return `${(num / 1000000).toFixed(2)}M km`;
    return `${Math.round(num).toLocaleString()} km`;
  };

  const formatDiameter = (min, max) => {
    const avg = (parseFloat(min) + parseFloat(max)) / 2;
    return `${Math.round(avg)} m`;
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loader">
          <div className="orbit"></div>
          <div className="planet"></div>
        </div>
        <p className="loading-text">Loading space data...</p>
      </div>
    );
  }

  return (
    <div className="app">
      {/* Animated Star Background */}
      <div className="stars"></div>
      <div className="stars2"></div>
      <div className="stars3"></div>

      {/* Header */}
      <header className="header">
        <div className="logo">
          <span className="logo-icon">🚀</span>
          <h1>SPACE<span>HUB</span></h1>
        </div>
        <nav className="nav">
          <button 
            className={activeSection === 'apod' ? 'active' : ''} 
            onClick={() => setActiveSection('apod')}
          >
            <span className="nav-icon">🌌</span> APOD
          </button>
          <button 
            className={activeSection === 'asteroids' ? 'active' : ''} 
            onClick={() => setActiveSection('asteroids')}
          >
            <span className="nav-icon">☄️</span> Asteroids
          </button>
          <button 
            className={activeSection === 'mars' ? 'active' : ''} 
            onClick={() => setActiveSection('mars')}
          >
            <span className="nav-icon">🔴</span> Mars
          </button>
        </nav>
        <div className="status">
          <span className="status-dot"></span>
          NASA API Connected
        </div>
      </header>

      {/* Main Content */}
      <main className="main">
        {/* APOD Section */}
        {activeSection === 'apod' && apod && (
          <section className="apod-section fade-in">
            <div className="section-header">
              <h2>Astronomy Picture of the Day</h2>
              <span className="date-badge">{apod.date}</span>
            </div>
            <div className="apod-content">
              <div className="apod-image-container">
                {apod.media_type === 'video' ? (
                  <iframe 
                    src={apod.url} 
                    title={apod.title}
                    className="apod-video"
                    allowFullScreen
                  />
                ) : (
                  <img src={apod.url} alt={apod.title} className="apod-image" />
                )}
                <div className="image-glow"></div>
              </div>
              <div className="apod-info">
                <h3>{apod.title}</h3>
                <p className="apod-explanation">{apod.explanation}</p>
                {apod.copyright && (
                  <p className="copyright">📷 {apod.copyright}</p>
                )}
                <a 
                  href={apod.hdurl || apod.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hd-button"
                >
                  <span>View HD</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15,3 21,3 21,9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </a>
              </div>
            </div>
          </section>
        )}

        {/* Asteroids Section */}
        {activeSection === 'asteroids' && (
          <section className="asteroids-section fade-in">
            <div className="section-header">
              <h2>Near Earth Objects Today</h2>
              <span className="count-badge">{asteroids.length} objects detected</span>
            </div>
            <div className="asteroids-grid">
              {asteroids.map((asteroid, index) => (
                <div 
                  key={asteroid.id} 
                  className={`asteroid-card ${asteroid.is_potentially_hazardous_asteroid ? 'hazardous' : ''}`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="asteroid-visual">
                    <div 
                      className="asteroid-sphere"
                      style={{ 
                        '--size': `${Math.min(80, Math.max(30, parseFloat(asteroid.estimated_diameter.meters.estimated_diameter_max) / 10))}px`
                      }}
                    ></div>
                  </div>
                  <div className="asteroid-info">
                    <h4>{asteroid.name.replace(/[()]/g, '')}</h4>
                    <div className="asteroid-stats">
                      <div className="stat">
                        <span className="stat-label">Diameter</span>
                        <span className="stat-value">
                          {formatDiameter(
                            asteroid.estimated_diameter.meters.estimated_diameter_min,
                            asteroid.estimated_diameter.meters.estimated_diameter_max
                          )}
                        </span>
                      </div>
                      <div className="stat">
                        <span className="stat-label">Distance</span>
                        <span className="stat-value">
                          {formatDistance(asteroid.close_approach_data[0]?.miss_distance.kilometers)}
                        </span>
                      </div>
                      <div className="stat">
                        <span className="stat-label">Speed</span>
                        <span className="stat-value">
                          {Math.round(parseFloat(asteroid.close_approach_data[0]?.relative_velocity.kilometers_per_hour)).toLocaleString()} km/s
                        </span>
                      </div>
                    </div>
                    {asteroid.is_potentially_hazardous_asteroid && (
                      <div className="hazard-badge">
                        <span>⚠️</span> Potentially Hazardous
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Mars Section - Rover Info & Gallery */}
        {activeSection === 'mars' && (
          <section className="mars-section fade-in">
            <div className="section-header">
              <h2>Mars Exploration</h2>
              <span className="rover-badge">Active Missions</span>
            </div>

            {/* Rovers Grid */}
            <div className="rovers-grid">
              {/* Curiosity */}
              <div className="rover-card">
                <div className="rover-header">
                  <span className="rover-emoji">🤖</span>
                  <div>
                    <h3>Curiosity Rover</h3>
                    <span className="rover-status active">● Active since 2012</span>
                  </div>
                </div>
                <div className="rover-image">
                  <img src="https://mars.nasa.gov/msl-raw-images/msss/04847/mhli/4847MH0003360011800154C00_DXXX.jpg" alt="Mars surface by Curiosity" />
                </div>
                <div className="rover-stats">
                  <div className="rover-stat">
                    <span className="stat-num">12+</span>
                    <span className="stat-label">Years Active</span>
                  </div>
                  <div className="rover-stat">
                    <span className="stat-num">31 km</span>
                    <span className="stat-label">Distance Traveled</span>
                  </div>
                  <div className="rover-stat">
                    <span className="stat-num">1M+</span>
                    <span className="stat-label">Photos Taken</span>
                  </div>
                </div>
                <p className="rover-desc">
                  Exploring Gale Crater, Curiosity discovered evidence of ancient rivers and lakes, proving Mars once had conditions suitable for microbial life.
                </p>
              </div>

              {/* Perseverance */}
              <div className="rover-card">
                <div className="rover-header">
                  <span className="rover-emoji">🚀</span>
                  <div>
                    <h3>Perseverance Rover</h3>
                    <span className="rover-status active">● Active since 2021</span>
                  </div>
                </div>
                <div className="rover-image">
                  <img src="https://mars.nasa.gov/mars2020-raw-images/pub/ods/surface/sol/01412/ids/edr/browse/zcam/ZR0_1412_0792297259_894EBY_N0680142ZCAM09468_0340LMJ01_1200.jpg" alt="Mars surface by Perseverance" />
                </div>
                <div className="rover-stats">
                  <div className="rover-stat">
                    <span className="stat-num">3+</span>
                    <span className="stat-label">Years Active</span>
                  </div>
                  <div className="rover-stat">
                    <span className="stat-num">25 km</span>
                    <span className="stat-label">Distance Traveled</span>
                  </div>
                  <div className="rover-stat">
                    <span className="stat-num">500K+</span>
                    <span className="stat-label">Photos Taken</span>
                  </div>
                </div>
                <p className="rover-desc">
                  Searching for ancient microbial life in Jezero Crater. It carries Ingenuity, the first helicopter to fly on another planet!
                </p>
              </div>
            </div>

            {/* Mars Facts */}
            <div className="mars-facts">
              <h3>🔴 Mars Quick Facts</h3>
              <div className="facts-grid">
                <div className="fact-item">
                  <span className="fact-icon">🌡️</span>
                  <div>
                    <span className="fact-value">-60°C</span>
                    <span className="fact-label">Average Temperature</span>
                  </div>
                </div>
                <div className="fact-item">
                  <span className="fact-icon">📏</span>
                  <div>
                    <span className="fact-value">687 days</span>
                    <span className="fact-label">Year Length</span>
                  </div>
                </div>
                <div className="fact-item">
                  <span className="fact-icon">🌍</span>
                  <div>
                    <span className="fact-value">225M km</span>
                    <span className="fact-label">Distance from Earth</span>
                  </div>
                </div>
                <div className="fact-item">
                  <span className="fact-icon">⛰️</span>
                  <div>
                    <span className="fact-value">21.9 km</span>
                    <span className="fact-label">Olympus Mons Height</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Ingenuity */}
            <div className="ingenuity-card">
              <div className="ingenuity-icon">🚁</div>
              <div className="ingenuity-info">
                <h4>Ingenuity Helicopter</h4>
                <p>The first aircraft to achieve powered flight on another planet. Completed 72 flights before retiring in January 2024.</p>
                <div className="ingenuity-stats">
                  <span>✈️ 72 Flights</span>
                  <span>📏 17+ km Total</span>
                  <span>⏱️ 128 min Airtime</span>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>Built with NASA Open API • <a href="https://api.nasa.gov" target="_blank" rel="noopener noreferrer">api.nasa.gov</a></p>
      </footer>
    </div>
  );
}

export default App;