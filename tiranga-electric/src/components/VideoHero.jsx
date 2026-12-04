import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE, ABOUT } from '../data/site.js';

export default function VideoHero() {
  const bg = useRef(null);
  const [modal, setModal] = useState(false);

  useEffect(() => {
    // Respect "reduce motion": leave the poster image instead of autoplaying.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) bg.current?.pause();
  }, []);

  useEffect(() => {
    if (!modal) return;
    const onKey = (e) => e.key === 'Escape' && setModal(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modal]);

  return (
    <section className="video-hero">
      <video ref={bg} className="video-bg" autoPlay muted loop playsInline poster={SITE.heroPoster}>
        <source src={SITE.heroVideoMobile} type="video/mp4" media="(max-width: 700px)" />
        <source src={SITE.heroVideo} type="video/mp4" />
      </video>
      <div className="video-shade" />
      <div className="wrap video-copy">
        <h1>{ABOUT.tagline}</h1>
        <p>Electric scooters and e-cycles, built in Wada, Palghar.</p>
        <div className="btn-row">
          <Link to="/book-a-test-ride" className="btn btn-primary">Book a Test Ride</Link>
          <Link to="/products" className="btn btn-light">Explore models</Link>
          <button className="play" onClick={() => setModal(true)}>
            <span className="play-dot" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M8 5v14l11-7z" /></svg></span>
            Play Video
          </button>
        </div>
      </div>

      {modal && (
        <div className="modal" role="dialog" aria-modal="true" aria-label="Tiranga Electric video" onClick={() => setModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-x" onClick={() => setModal(false)} aria-label="Close video">&times;</button>
            <video src={SITE.heroVideo} controls autoPlay playsInline />
          </div>
        </div>
      )}
    </section>
  );
}
