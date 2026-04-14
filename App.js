import React, { useState, useRef, useEffect } from 'react';
import './App.css';

function App() {
  const [phase, setPhase] = useState('greeting'); 
  const audioRef = useRef(null);
  const letterRef = useRef(null);
  const finalScrollEndRef = useRef(null);

  const startJourney = () => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch(e => console.log('Audio play failed:', e));
    }
    setPhase('gallery');
  };

  useEffect(() => {
    if (phase !== 'gallery') return;
    
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setTimeout(() => {
            window.scrollTo(0, 0);
            setPhase('final');
          }, 2500);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (letterRef.current) {
      observer.observe(letterRef.current);
    }

    return () => observer.disconnect();
  }, [phase]);

  useEffect(() => {
    if (phase !== 'final') return;
    
    const endObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setTimeout(() => {
            window.scrollTo(0, 0);
            setPhase('video');
          }, 800);
          endObserver.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (finalScrollEndRef.current) {
      endObserver.observe(finalScrollEndRef.current);
    }

    return () => endObserver.disconnect();
  }, [phase]);

  return (
    <div className="App">
      <audio ref={audioRef} src="/song.mp3" loop />
      
      {phase === 'greeting' && (
        <div className="fullscreen-container flex-center" onClick={startJourney} style={{ cursor: 'pointer' }}>
          <div className="greeting-text z-front">
            <span>H</span><span>e</span><span>l</span><span>l</span><span>o</span>
            <br />
            <span>S</span><span>a</span><span>a</span><span>n</span><span>v</span><span>i</span><span>❤️</span>
          </div>
          <p className="click-hint fadeIn" style={{ animationDelay: '2.5s', opacity: 0, animationFillMode: 'forwards', marginTop: '40px', color: '#fff', fontSize: '1.2rem', fontFamily: "'Outfit', sans-serif" }}>
            Tap anywhere to see your surprise ✨
          </p>
        </div>
      )}

      {(phase === 'gallery' || phase === 'final') && (
        <div className="fixed-background">
          <video autoPlay loop muted playsInline className="background-video">
            <source src="/background.mp4" type="video/mp4" />
          </video>
          <div className="video-overlay"></div>
        </div>
      )}

      {phase === 'gallery' && (
        <div className="content-container fadeIn">
          <main className="gallery z-front">
            <div className="photo-card slideUp">
              <div className="polaroid">
                <img src="/photo1.png" alt="Ours" />
                <div className="caption">CutiePie</div>
              </div>
            </div>
            
            <div className="photo-card slideUp" style={{animationDelay: '0.3s'}}>
              <div className="polaroid">
                <img src="/photo2.png" alt="Flowers" />
                <div className="caption">MinecraftHolic</div>
              </div>
            </div>

            <div className="photo-card slideUp" style={{animationDelay: '0.6s'}}>
              <div className="polaroid">
                <img src="/photo3.png" alt="Together" />
                <div className="caption">ValoHolic</div>
              </div>
            </div>
          </main>
          
          <div className="love-letter z-front slideUp" style={{animationDelay: '1s'}} ref={letterRef}>
            <p>I like to talk with you. ❤️</p>
          </div>
          
          <div className="floating-hearts">
            <div className="heart">❤️</div>
            <div className="heart">💖</div>
            <div className="heart">💕</div>
            <div className="heart">💗</div>
            <div className="heart">💞</div>
          </div>
        </div>
      )}

      {phase === 'final' && (
        <div className="content-container fadeIn">
          <main className="gallery z-front">
            <div className="photo-card slideUp" style={{animationDelay: '0.2s'}}>
              <div className="polaroid">
                <img src="/photo5.png" alt="Memories 1" />
                <div className="caption">Cute 😊</div>
              </div>
            </div>

            <div className="photo-card highlighted-photo slideUp" style={{animationDelay: '0.8s'}}>
              <div className="polaroid">
                <img src="/photo4.png" alt="Highlight" />
                <div className="caption">Charm ❤️‍🔥</div>
              </div>
            </div>

            <div className="photo-card slideUp" style={{animationDelay: '0.4s'}}>
              <div className="polaroid">
                <img src="/photo6.png" alt="Memories 2" />
                <div className="caption">Perfect ✨</div>
              </div>
            </div>

            <div className="photo-card slideUp" style={{animationDelay: '0.6s'}}>
              <div className="polaroid">
                <img src="/photo7.png" alt="Memories 3" />
                <div className="caption">Beautiful 💫</div>
              </div>
            </div>
          </main>

          <div ref={finalScrollEndRef} style={{ height: '150px', width: '100%', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', marginTop: '20px' }}>
            <p className="fadeIn" style={{ animationDelay: '2s', color: 'rgba(255,255,255,0.8)', fontSize: '1.2rem', fontFamily: "'Outfit', sans-serif" }}>Scroll down to continue ✨</p>
          </div>
          
          <div className="floating-hearts">
            <div className="heart">❤️</div>
            <div className="heart">💖</div>
            <div className="heart">💕</div>
            <div className="heart">💗</div>
            <div className="heart">💞</div>
          </div>
        </div>

      )}
      {phase === 'video' && (
        <div className="fullscreen-container flex-center fadeIn" style={{ background: '#0a0a0a', zIndex: 100, padding: '6vh 5vw', boxSizing: 'border-box' }}>
          <video 
            src="/vid1.mp4" 
            playsInline
            muted
            loop
            autoPlay
            controls
            style={{ width: '100%', height: '100%', maxHeight: '88vh', objectFit: 'contain', borderRadius: '12px' }}
          />
        </div>
      )}
    </div>
  );
}

export default App;
