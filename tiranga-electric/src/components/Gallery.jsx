import { useState } from 'react';

// variant: strip (scroll-snap row), main (large image + thumbnails), mosaic (grid)
export default function Gallery({ images, name, variant = 'main' }) {
  const [i, setI] = useState(0);
  if (variant === 'strip') {
    return (
      <div className="g-strip" tabIndex={0} aria-label={`${name} photos`}>
        {images.map((src, n) => <img key={src + n} src={src} alt={`${name} view ${n + 1}`} loading="lazy" />)}
      </div>
    );
  }
  if (variant === 'mosaic') {
    return (
      <div className="g-mosaic">
        {images.map((src, n) => <img key={src + n} src={src} alt={`${name} view ${n + 1}`} loading="lazy" />)}
      </div>
    );
  }
  return (
    <div className="g-main">
      <div className="g-stage"><img src={images[i]} alt={`${name} view ${i + 1}`} /></div>
      <div className="g-thumbs">
        {images.map((src, n) => (
          <button key={src + n} className={n === i ? 'on' : ''} onClick={() => setI(n)} aria-label={`Show view ${n + 1}`}>
            <img src={src} alt="" />
          </button>
        ))}
      </div>
    </div>
  );
}
