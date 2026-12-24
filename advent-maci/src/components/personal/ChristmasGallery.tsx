import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Heart, Sparkles } from 'lucide-react';
import type { PersonalMedia } from '../../content/personalTypes';
import { personalAsset } from '../../services/personal';
import { asset } from '../../services/assets';

function MemoryImage({ item, decorative = false }: { item: PersonalMedia; decorative?: boolean }) {
  const [failed, setFailed] = useState(false);
  return <>
    <img
      className="memory-photo"
      data-rotation={failed ? undefined : item.rotation}
      src={failed ? asset('hero/hero-desktop.webp') : personalAsset(item.src)}
      alt={decorative ? '' : failed ? 'Ilustración del calendario; la fotografía no se pudo cargar' : item.alt || item.title}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
    {failed && !decorative && <span className="memory-photo-error">Este recuerdo no se pudo cargar. Puedes seguir con los demás.</span>}
  </>;
}

export default function ChristmasGallery({ photos, title }: { photos: PersonalMedia[]; title?: string }) {
  const [active, setActive] = useState(0);
  const [instant, setInstant] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const item = photos[active];
  const number = (index: number) => String(index + 1).padStart(2, '0');

  function select(index: number, fromKeyboard = false) {
    setInstant(fromKeyboard);
    setActive((index + photos.length) % photos.length);
  }

  return (
    <section className="christmas-album" aria-label="Galería de recuerdos" aria-roledescription="carrusel" data-instant={instant || undefined}
      onKeyDown={event => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? photos.length - 1 : active + (event.key === 'ArrowRight' ? 1 : -1);
        select(next, true);
      }}>
      <div className="album-heading">
        <span className="album-kicker"><Sparkles size={14} aria-hidden="true" /> UN PEDACITO DE NUESTRA HISTORIA</span>
        <h3>{title || 'Qué bonito coincidir contigo'}</h3>
        <p>Hay momentos que dan ganas de guardar para siempre.</p>
      </div>

      <div className="memory-keepsake">
        <img className="album-tape" src={asset('interactions/memories/washi-tape-hearts.svg')} alt="" />
        <div className="memory-stage" data-instant={instant || undefined}
          onTouchStart={event => {
            const point = event.touches.length === 1 ? event.touches[0] : null;
            touch.current = point ? { x: point.clientX, y: point.clientY } : null;
          }}
          onTouchCancel={() => { touch.current = null; }}
          onTouchEnd={event => {
            const start = touch.current;
            touch.current = null;
            if (!start || event.touches.length || !event.changedTouches[0]) return;
            const dx = event.changedTouches[0].clientX - start.x;
            const dy = event.changedTouches[0].clientY - start.y;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) select(active + (dx < 0 ? 1 : -1));
          }}>
          {photos.map((photo, index) => <div
            key={photo.id}
            className={`memory-slide ${index === active ? 'is-active' : ''}`}
            aria-hidden={index !== active}
            role="group"
            aria-roledescription="diapositiva"
            aria-label={`${index + 1} de ${photos.length}: ${photo.title}`}>
            <MemoryImage item={photo} />
          </div>)}
          <span className="memory-stamp" aria-hidden="true"><Heart size={13} /> para recordar</span>
        </div>

        <div className="memory-caption" aria-live="polite" aria-atomic="true">
          <span className="memory-chapter">RECUERDO {number(active)} / {String(photos.length).padStart(2, '0')}</span>
          <h4>{item.title}</h4>
          <p>{item.caption}</p>
        </div>
        {photos.length > 1 && <div className="memory-controls">
          <button className="memory-arrow" aria-label="Recuerdo anterior" onClick={event => select(active - 1, event.detail === 0)}><ArrowLeft size={19} /></button>
          <span>Un recuerdo a la vez, sin prisa.</span>
          <button className="memory-arrow" aria-label="Siguiente recuerdo" onClick={event => select(active + 1, event.detail === 0)}><ArrowRight size={19} /></button>
        </div>}
      </div>

      <div className="memory-filmstrip" aria-label="Elegir un recuerdo">
        {photos.map((photo, index) => <button
          key={photo.id}
          className={`memory-thumbnail ${index === active ? 'is-selected' : ''}`}
          aria-label={`Ver recuerdo ${index + 1}: ${photo.title}`}
          aria-pressed={index === active}
          onClick={event => select(index, event.detail === 0)}>
          <span className="memory-thumbnail-image"><MemoryImage item={photo} decorative /></span>
          <span className="memory-thumbnail-number">{number(index)} <Heart size={10} fill={index === active ? 'currentColor' : 'none'} aria-hidden="true" /></span>
        </button>)}
      </div>
      <p className="album-postscript"><Heart size={15} aria-hidden="true" /> Por estos momentos y por los que todavía nos esperan.</p>
    </section>
  );
}
