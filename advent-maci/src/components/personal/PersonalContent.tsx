import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Heart } from 'lucide-react';
import { personalAsset, personalDay, personalLetter } from '../../services/personal';
import { asset } from '../../services/assets';
import { claimPlayback, releasePlayback, stopPlayback } from '../../services/playback';
import type { PersonalMedia } from '../../content/personalTypes';
import ChristmasGallery from './ChristmasGallery';

function Photo({ item, index }: { item: PersonalMedia; index: number }) {
  const [failed, setFailed] = useState(false);
  return (
    <figure className="personal-polaroid reveal" style={{ animationDelay: `${Math.min(index, 5) * 90}ms` }}>
      <img className="polaroid-tape" src={asset('interactions/memories/washi-tape-hearts.svg')} alt="" />
      <img
        className={`personal-photo ${failed ? 'illustrated' : ''}`}
        src={failed ? asset('hero/hero-desktop.webp') : personalAsset(item.src)}
        alt={failed ? 'Ilustración del calendario' : item.alt || item.title}
        loading="lazy"
        onError={() => setFailed(true)}
      />
      <figcaption>{failed ? 'Una escena de este diciembre' : item.caption || item.title}</figcaption>
      {failed && <small>Ilustración del calendario</small>}
    </figure>
  );
}

function MediaPlayer({ item }: { item: PersonalMedia }) {
  const ref = useRef<HTMLMediaElement | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const element = ref.current;
    const visibility = () => { if (document.hidden) element?.pause(); };
    document.addEventListener('visibilitychange', visibility);
    return () => {
      element?.pause();
      if (element) releasePlayback(element);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);
  const onPlay = () => {
    const element = ref.current;
    if (element) claimPlayback(element, () => element.pause());
  };
  const onPause = () => { if (ref.current) releasePlayback(ref.current); };
  return (
    <figure className="personal-media">
      <figcaption>{item.title}</figcaption>
      {failed ? <p role="status">Este detalle no se ha podido cargar. Puedes seguir disfrutando los demás.</p> : item.type === 'video' ? (
        <video ref={node => { ref.current = node; }} controls playsInline preload="none"
          poster={personalAsset(item.poster) || undefined} aria-label={item.title}
          onPlay={onPlay} onPause={onPause} onEnded={onPause} onError={() => setFailed(true)}>
          <source src={personalAsset(item.src)} />
          {item.captions && <track kind="captions" src={personalAsset(item.captions)} srcLang="es" label="Español" default />}
          Tu navegador no puede reproducir este video.
        </video>
      ) : (
        <audio ref={node => { ref.current = node; }} controls preload="none" aria-label={item.title}
          onPlay={onPlay} onPause={onPause} onEnded={onPause} onError={() => setFailed(true)}>
          <source src={personalAsset(item.src)} />
          Tu navegador no puede reproducir este audio.
        </audio>
      )}
      {item.caption && <p>{item.caption}</p>}
      {item.transcript && <details><summary>Leer transcripción</summary><p>{item.transcript}</p></details>}
    </figure>
  );
}

export default function PersonalContent({ day, includeLetter = true }: { day: number; includeLetter?: boolean }) {
  const content = personalDay(day);
  const photos = content.media.filter(item => item.type === 'photo' && item.approvedForPublication);
  const players = content.media.filter(item => item.type !== 'photo' && item.approvedForPublication);
  const letter = includeLetter && content.letter ? personalLetter(day) : '';
  const showGallery = photos.length > 0 || day === 24;
  if (!showGallery && !players.length && !content.messages.length && !content.songs.length && !letter) return null;
  return (
    <section className={`personal-content personal-day-${day}`} aria-label="Detalles personales de este día">
      {content.messages.map((message, index) => <p className="personal-message" key={index}>{message}</p>)}
      {day === 24 && photos.length > 0 ? <ChristmasGallery photos={photos} title={content.galleryTitle} /> : showGallery && <section className="personal-gallery" aria-label="Galería de recuerdos">
        <div className="personal-gallery-heading">
          <img src={asset('characters/hk-holding-letter.webp')} alt="Hello Kitty acompañando tus recuerdos" loading="lazy" />
          <div><Heart size={19} /><h3>{content.galleryTitle || 'Pequeños momentos para guardar'}</h3></div>
        </div>
        <div className="personal-polaroids">
          {photos.length ? photos.map((item, index) => <Photo key={item.id} item={item} index={index} />) : (
            <figure className="personal-polaroid reveal">
              <img className="polaroid-tape" src={asset('interactions/memories/washi-tape-hearts.svg')} alt="" />
              <img className="personal-photo illustrated" src={asset('hero/hero-desktop.webp')} alt="Ilustración de Kitty junto al árbol navideño" loading="lazy" />
              <figcaption>Una escena de este diciembre</figcaption>
              <small>Ilustración del calendario</small>
            </figure>
          )}
        </div>
      </section>}
      {players.map(item => <MediaPlayer key={item.id} item={item} />)}
      {content.songs.map(song => <article className="personal-song" key={song.id}>
        <span className="eyebrow">UNA CANCIÓN PARA ESTE DÍA</span>
        <h3>{song.title}</h3><p>{song.artist}</p>
        {song.dedication && <p>{song.dedication}</p>}
        <a className="secondary" href={song.url} target="_blank" rel="noreferrer" onClick={stopPlayback}>
          Escuchar en el enlace oficial <ExternalLink size={16} />
        </a>
      </article>)}
      {letter && <article className="letter personal-letter" aria-label="Carta personal">
        {letter.split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      </article>}
    </section>
  );
}
