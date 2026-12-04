import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { photos, pageMedia } from './ministryPhotos';

export function MediaFeature({ path }) {
  const config = pageMedia[path];
  if (!config) return null;
  const [image, title, text, href, label] = config.feature;
  const photo = photos[image];
  const content = <>{label}<span aria-hidden="true"> ↗</span></>;
  return <section className="mp-media-feature"><div className="mp-feature-photo"><img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" width="960" height="640"/></div><div className="mp-feature-copy"><p className="mp-eyebrow">Faith in every moment</p><h2>{title}</h2><p>{text}</p>{href.startsWith('https') ? <a className="mp-button mp-button-light" href={href} target="_blank" rel="noopener noreferrer">{content}</a> : <Link className="mp-button mp-button-light" to={href}>{content}</Link>}</div></section>;
}

export function PhotoGallery({ path }) {
  const config = pageMedia[path];
  const [selected, setSelected] = useState(0);
  const dialog = useRef(null);
  const touchStart = useRef(null);
  const count = config?.gallery.length || 0;
  const change = direction => setSelected(index => (index + direction + count) % count);
  useEffect(() => {
    const element = dialog.current;
    return () => { element?.close(); };
  }, []);
  if (!config) return null;
  const current = photos[config.gallery[selected]];
  const close = () => dialog.current?.close();
  return <section className="mp-section mp-gallery-section"><div className="mp-container"><div className="mp-gallery-heading"><div><p className="mp-eyebrow">Our life in pictures</p><h2>{config.title}</h2><p>{config.intro}</p></div><span className="mp-gallery-hint">Tap a photo to explore <span aria-hidden="true">↗</span></span></div><div className="mp-photo-grid">{config.gallery.map((key, index) => {
    const photo = photos[key];
    return <button className="mp-photo-tile" key={key} aria-label={`Enlarge photo: ${photo.caption}`} onClick={() => { setSelected(index); dialog.current.showModal(); }}><img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" width="960" height="640"/><span className="mp-photo-caption">{photo.caption}<span aria-hidden="true">＋</span></span></button>;
  })}</div></div><dialog ref={dialog} className="mp-lightbox" aria-label="Ministry photo gallery" onClick={e => { if (e.target === dialog.current) close(); }} onKeyDown={e => { if(e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); } if(e.key === 'ArrowRight') change(1); if(e.key === 'ArrowLeft') change(-1); }}><div className="mp-lightbox-top"><span>{selected + 1} / {count} · GLIM in pictures</span><button type="button" onClick={close} aria-label="Close photo gallery" autoFocus>✕</button></div><div className="mp-lightbox-image" onTouchStart={e => { touchStart.current = e.changedTouches[0].clientX; }} onTouchEnd={e => { if(touchStart.current === null) return; const distance = e.changedTouches[0].clientX - touchStart.current; if(Math.abs(distance) > 45) change(distance < 0 ? 1 : -1); touchStart.current = null; }}><img src={current.src} alt={current.alt}/></div><div className="mp-lightbox-bottom"><button type="button" onClick={() => change(-1)} aria-label="Previous photo">←</button><p aria-live="polite">{current.caption}</p><button type="button" onClick={() => change(1)} aria-label="Next photo">→</button></div></dialog></section>;
}
