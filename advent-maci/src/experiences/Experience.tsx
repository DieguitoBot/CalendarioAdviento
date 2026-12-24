import { useEffect, useRef, useState } from 'react';
import { Heart, Star, Flower2, ExternalLink, Download, Check } from 'lucide-react';
import type { Day } from '../content/calendar';
import { days } from '../content/calendar';
import { siteConfig } from '../content/siteConfig';
import { letters } from '../content/letters';
import { smiles, qualities, vouchers } from '../content/messages';
import { music } from '../content/music';
import { experienceCopy as copy } from '../content/experienceCopy';
import { asset, dayArt } from '../services/assets';
import { useSaved } from '../hooks/useSaved';
import { countdown, unlockDate } from '../services/calendar';
import PersonalContent from '../components/personal/PersonalContent';
import { personalDay, personalLetter } from '../services/personal';
const art = (path: string) => asset(`interactions/${path}.svg`);
export function Letter({ text }: {
    text: string;
}) { return <article className="letter"><img src={asset('decorations/heart-wax-seal.svg')} alt=""/><p className="letter-salute">Para {siteConfig.recipient},</p>{text.split('\n\n').map((p, i) => <p key={i}>{p}</p>)}<p className="signature">{siteConfig.signature}</p></article>; }
function Envelope({ text }: {
    text: string;
}) { const [open, setOpen] = useState(false); return open ? <div className="reveal"><Letter text={text}/></div> : <button className="envelope" onClick={() => setOpen(true)} aria-label="Abrir la carta"><img src={asset('gifts/gift-envelope-seal-closed.svg')} alt="Sobre rosa con sello de corazón"/><span>Toca el sello. Hay unas palabras para ti.</span></button>; }
function Hearts() { const [active, setActive] = useState(-1); return <><div className="heart-choices">{smiles.slice(0, 4).map((_, i) => <button aria-label={`Descubrir mensaje ${i + 1}`} className={active === i ? 'selected' : ''} key={i} onClick={() => setActive(i)}><Heart fill="currentColor" size={48}/></button>)}</div><p className="message" aria-live="polite">{active < 0 ? 'Elige un corazón. Cada uno guarda algo bonito.' : smiles[active]}</p></>; }
function Bouquet() { const [count, setCount] = useState(0); const flowers = ['rose', 'tulip', 'camellia', 'babysbreath', 'rose']; return <><div className="bouquet"><img className="wrap-back" src={art('bouquet/bouquet-wrap-back')} alt=""/>{flowers.slice(0, count).map((f, i) => <img key={i} className="flower reveal" src={art(`bouquet/flower-${f}`)} alt={`Flor ${i + 1}`} style={{ left: `${11 + i * 13}%`, top: `${i % 2 ? 3 : 11}%`, transform: `rotate(${(i - 2) * 13}deg)` }}/>)}<img className="wrap-front" src={art('bouquet/bouquet-wrap-front')} alt="Papel de ramo con lazo"/></div><button className="primary" disabled={count === 5} onClick={() => setCount(count + 1)}><Flower2 size={18}/>{count === 5 ? 'Un ramo para ti' : 'Añadir una flor'} · {count}/5</button><p aria-live="polite">{count === 5 ? copy.bouquet.complete : copy.bouquet.growing}</p></>; }
const points = [[50, 26], [35, 14], [18, 23], [14, 45], [30, 64], [50, 82], [70, 64], [86, 45], [82, 23], [65, 14]];
function Sky({ connect = false }: {
    connect?: boolean;
}) { const [selected, setSelected] = useState<number[]>([]); const [message, setMessage] = useState(''); const done = selected.length === points.length; function choose(i: number) { if (connect) {
    if (i === selected.length) {
        setSelected([...selected, i]);
        setMessage(i === points.length - 1 ? copy.constellation.complete : copy.constellation.next);
    }
    else
        setMessage(`Busca la estrella ${selected.length + 1}. Sin prisa.`);
}
else {
    setMessage(smiles[i % smiles.length]);
    setSelected([...new Set([...selected, i])]);
} } return <><div className="sky"><img className="moon" src={art('starry-sky/crescent-moon')} alt="Luna creciente"/>{connect && <svg className="constellation-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points={selected.map(i => points[i].join(',')).join(' ') + (done ? ' ' + points[0].join(',') : '')} fill="none" stroke="#fff0ce" strokeWidth=".7"/></svg>}{points.map(([x, y], i) => <button key={i} style={{ left: `${x}%`, top: `${y}%` }} aria-label={`Estrella ${i + 1}`} className={`sky-star ${selected.includes(i) ? 'lit' : ''}`} onClick={() => choose(i)}><Star fill="currentColor"/>{connect && <span>{i + 1}</span>}</button>)}{done && connect && <img className="shooting" src={art('constellation/shooting-star')} alt="Estrella fugaz"/>}</div><p className="message" aria-live="polite">{message || (connect ? copy.constellation.instructions : copy.sky)}</p></>; }
function Wish() { const [wish, save, failed] = useSaved('wish', '', v => typeof v === 'string'); const [shoot, setShoot] = useState(0); return <><div className="sky wish-sky"><button className="wish-star" aria-label="Enviar mi deseo a las estrellas" onClick={() => setShoot(shoot + 1)}><img src={art('starry-sky/wish-star-active')} alt="Estrella de los deseos"/></button>{shoot > 0 && <img key={shoot} className="shooting" src={art('constellation/shooting-star')} alt="Tu estrella fugaz cruza el cielo"/>}</div><label className="field">Un deseo, solo si te apetece<textarea maxLength={600} value={wish} onChange={e => save(e.target.value)} placeholder="Puedes escribirlo o guardártelo para ti…"/></label><p className="small">{failed ? 'Tu navegador no permite guardarlo; permanecerá solo mientras esta página esté abierta.' : 'Se guarda únicamente en este navegador. Nadie lo recibe.'}</p><p aria-live="polite">{shoot > 0 ? copy.wish.sent : copy.wish.waiting}</p></>; }
function Song({ second = false }: {
    second?: boolean;
}) { const song = second ? music.seasons : music.start; return <div className="song"><div className="song-cover"><img src={asset('characters/hk-listening-music.webp')} alt="Hello Kitty escuchando música con auriculares rosas"/></div><span className="eyebrow">UNA CANCIÓN ELEGIDA PARA TI</span><h3>{song.title}</h3><p>{song.artist}</p><p>{song.note}</p><a className="primary" href={song.url} target="_blank" rel="noreferrer">Escuchar en Spotify <ExternalLink size={16}/></a><p className="small">La reproducción se controla en Spotify.</p></div>; }
function Jar() { const [index, setIndex] = useState(-1); return <><div className="jar" aria-hidden="true"><div className="jar-lid"/>{[0, 1, 2, 3, 4].map(i => <Heart key={i} fill="currentColor" style={{ transform: `rotate(${i * 19 - 35}deg)` }}/>)}</div><button className="primary" onClick={() => setIndex(prev => { const offset = 1 + Math.floor(Math.random() * (smiles.length - 1)); return prev < 0 ? 0 : (prev + offset) % smiles.length; })}>Sacar una sonrisa</button><p className="message" aria-live="polite">{index < 0 ? copy.jar : smiles[index]}</p></>; }
function Garden() { const [stage, setStage] = useState(0); const stages = ['1-sprout', '2-buds', '3-bloom', '4-magical']; return <><img key={stage} className="garden-art reveal" src={art(`garden/garden-stage-${stages[stage]}`)} alt={`Jardín, etapa ${stage + 1}: ${['brotes', 'capullos', 'flores', 'jardín completo'][stage]}`}/><button className="primary" disabled={stage === 3} onClick={() => setStage(stage + 1)}>{stage === 3 ? 'Tu jardín está floreciendo' : 'Regar mi jardín'}</button><p aria-live="polite">{stage === 3 ? copy.garden.complete : copy.garden.growing}</p></>; }
function Album() { return <><p>Pequeñas escenas de este diciembre. Hay espacio para los recuerdos que quieras guardar.</p><div className="polaroids">{([{ src: asset('hero/hero-desktop.webp'), caption: 'Una tarde de diciembre' }, { src: asset('characters/hk-holding-letter.webp'), caption: 'Palabras en papel' }, { src: asset('characters/hk-hugging-heart.webp'), caption: 'Pequeños detalles' }]).map((photo, i) => <figure className="polaroid" key={i}><img src={photo.src} alt={photo.caption} loading="lazy"/><figcaption>{photo.caption}</figcaption></figure>)}</div><p className="small">Estas son ilustraciones del calendario; las fotos personales son opcionales.</p></>; }
function Puzzle() { const [pieces, setPieces] = useState([1, 0, 2, 3, 5, 4, 6, 8, 7]); const [selected, setSelected] = useState<number | null>(null); const done = pieces.every((p, i) => p === i); function pick(i: number) { if (selected === null)
    setSelected(i);
else {
    const next = [...pieces];
    [next[i], next[selected]] = [next[selected], next[i]];
    setPieces(next);
    setSelected(null);
} } return <><p>Toca dos piezas para intercambiarlas. Los números ayudan a colocarlas del 1 al 9.</p><div className="puzzle">{pieces.map((piece, i) => <button key={i} aria-label={`Posición ${i + 1}, pieza ${piece + 1}`} aria-pressed={selected === i} onClick={() => pick(i)} style={{ backgroundImage: `url(${asset('interactions/puzzle/puzzle-art-hk-winter.webp') || asset('characters/hk-waving.webp')})`, backgroundPosition: `${piece % 3 * 50}% ${Math.floor(piece / 3) * 50}%` }}><span>{piece + 1}</span></button>)}</div><p aria-live="polite">{done ? copy.puzzle.complete : selected !== null ? 'Ahora elige la pieza con la que quieras intercambiarla.' : copy.puzzle.waiting}</p><button className="text-button" onClick={() => { setPieces([1, 0, 2, 3, 5, 4, 6, 8, 7]); setSelected(null); }}>Volver a armar</button></>; }
function Adventure() {
  const targets = [2, 7, 11, 14];
  const [game, setGame] = useState({pos: 0, collected: [] as number[]});
  const done = game.collected.length === targets.length;
  function move(delta: number) {
    setGame(previous => {
      const crossesEdge = (delta === -1 && previous.pos % 4 === 0) || (delta === 1 && previous.pos % 4 === 3);
      const pos = crossesEdge ? previous.pos : Math.max(0, Math.min(15, previous.pos + delta));
      const collected = targets.includes(pos) && !previous.collected.includes(pos)
        ? [...previous.collected, pos] : previous.collected;
      return {pos, collected};
    });
  }
  return <>
    <p>Ayuda a Kitty a recoger cuatro estrellas. Usa las flechas o los botones de abajo.</p>
    <div className="adventure" tabIndex={0} aria-label="Tablero de aventura, usa las flechas"
      onKeyDown={event => {
        const delta = ({ArrowLeft:-1, ArrowRight:1, ArrowUp:-4, ArrowDown:4} as Record<string,number>)[event.key];
        if(delta) { event.preventDefault(); move(delta); }
      }}>
      {Array.from({length:16}, (_,index) => <div key={index}>
        {game.pos === index
          ? <img src={asset('characters/hk-waving.webp')} alt="Kitty" />
          : targets.includes(index) && !game.collected.includes(index)
            ? <Star fill="currentColor" aria-label="Estrella" /> : null}
      </div>)}
    </div>
    <div className="direction-controls">
      {([['Izquierda',-1],['Arriba',-4],['Abajo',4],['Derecha',1]] as const).map(([label,delta]) =>
        <button className="secondary" key={label} onClick={() => move(delta)}>{label}</button>)}
    </div>
    <p aria-live="polite">{done ? copy.adventure.complete : `${game.collected.length} de 4 estrellas. Puedes explorar sin prisa.`}</p>
  </>;
}
function Qualities() { const [index, setIndex] = useState(0); return <><div className="quality-card" key={index}><Heart /><p>{qualities[index]}</p></div><button className="secondary" onClick={() => setIndex((index + 1) % qualities.length)}>Descubrir otra tarjeta</button></>; }
function SurpriseBox({ midpoint = false, final = false, onOpened }: {
    midpoint?: boolean;
    final?: boolean;
    onOpened?: () => void;
}) { const [open, setOpen] = useState(false); const [index, setIndex] = useState(0); return <><button className={`surprise-box ${open ? 'box-open' : ''}`} aria-label={open ? 'Descubrir otro detalle' : 'Abrir la caja sorpresa'} onClick={() => { if (!open) {
    setOpen(true);
    onOpened?.();
}
else
    setIndex((index + 1) % 3); }}><img className="box-base" src={art('surprise-box/box-base')} alt="Caja de regalo rosa"/><img className="box-lid" src={art('surprise-box/box-lid')} alt=""/>{open && <img className="burst" src={art('surprise-box/burst-hearts-stars')} alt="Corazones y estrellas"/>}</button>{open && <div className="reveal confetti"><p className="message">{final ? copy.finalReveal : midpoint ? copy.midpoint : copy.box[index]}</p>{!midpoint && !final && <img className="tiny-illustration" src={asset(`decorations/${['star', 'flower-petals', 'heart'][index]}.svg`)} alt="Pequeña ilustración de regalo"/>}</div>}<p className="small">{open ? 'Puedes volver a tocar la caja.' : 'Toca el lazo para descubrir qué hay dentro.'}</p></>; }
const ornamentNames = ['heart', 'bow', 'bauble', 'bell', 'star-topper'];
const treePoints = [[50, 13], [37, 35], [62, 40], [28, 57], [51, 59], [73, 61], [35, 77], [65, 78]];
function Tree() { const [decor, save, failed] = useSaved<(string | null)[]>('tree', Array(8).fill(null), v => Array.isArray(v) && v.length === 8 && v.every(x => x === null || ornamentNames.includes(x))); const [chosen, setChosen] = useState('heart'); return <><p>Elige un adorno y toca un lugar del árbol. Puedes cambiarlo cuando quieras.</p><div className="ornament-picker">{ornamentNames.map(name => <button key={name} aria-label={`Elegir ${({ heart: 'corazón', bow: 'lazo', bauble: 'esfera', bell: 'campana', 'star-topper': 'estrella' })[name]}`} aria-pressed={chosen === name} onClick={() => setChosen(name)}><img src={art(`christmas-tree/${name === 'star-topper' ? 'tree-star-topper' : `ornament-${name}`}`)} alt=""/></button>)}</div><div className="tree"><img src={art('christmas-tree/bare-pink-tree')} alt="Árbol navideño rosa"/>{treePoints.map(([x, y], i) => <button key={i} aria-label={`Decorar posición ${i + 1}`} style={{ left: `${x}%`, top: `${y}%` }} onClick={() => { const next = [...decor]; next[i] = chosen; save(next); }}>{decor[i] ? <img src={art(`christmas-tree/${decor[i] === 'star-topper' ? 'tree-star-topper' : `ornament-${decor[i]}`}`)} alt={decor[i]!}/> : <span>+</span>}</button>)}</div><button className="text-button" onClick={() => save(Array(8).fill(null))}>Quitar adornos</button><p className="small" role="status">{failed ? 'No se pudo guardar en este navegador.' : 'La decoración se conserva en este navegador.'}</p></>; }
function Vouchers() { const [active, setActive] = useState<number[]>([]); return <><p>Pequeños detalles para cuando te apetezca. Sin fecha de caducidad ni compromisos.</p><div className="vouchers">{vouchers.map((v, i) => <button key={v} aria-pressed={active.includes(i)} onClick={() => setActive(active.includes(i) ? active.filter(x => x !== i) : [...active, i])}><span>VALE POR</span><strong>{v}</strong>{active.includes(i) ? <Check /> : <Heart />}<small>{active.includes(i) ? 'Guardado entre tus favoritos' : 'Solo si te apetece'}</small></button>)}</div></>; }
export function Countdown({ now, target }: {
    now: Date;
    target?: Date;
}) { const time = countdown(now, target); return time ? <div className="time-parts">{Object.entries(time).map(([key, value]) => <div key={key}><strong>{String(value).padStart(2, '0')}</strong><span>{{ days: 'días', hours: 'horas', minutes: 'minutos', seconds: 'segundos' }[key]}</span></div>)}</div> : <p className="message">{target ? 'La espera terminó. Tu regalo de Navidad ya está disponible.' : 'Las 24 sorpresas ya están disponibles. Puedes disfrutarlas a tu ritmo.'}</p>; }
function Final({ opened }: { opened: number[] }) {
    const [revealed, setRevealed] = useState(false);
    const [cardOpen, setCardOpen] = useState(false);
    const [saved, setSaved] = useState(false);
    const dedication = useRef<HTMLDivElement>(null);
    const hasPhotos = personalDay(24).media.some(item => item.type === 'photo' && item.approvedForPublication);
    const previousDays = days.filter(day => opened.includes(day.id) && day.id !== 24);
    useEffect(() => {
        if (!revealed) return;
        dedication.current?.focus({ preventScroll: true });
        const gentle = !window.matchMedia('(prefers-reduced-motion: reduce)').matches && !dedication.current?.closest('.motion-off');
        dedication.current?.scrollIntoView({ block: 'start', behavior: gentle ? 'smooth' : 'instant' });
    }, [revealed]);
    function download() {
        const text = `Feliz Navidad, ${siteConfig.recipient}\n\n${personalLetter(24, letters.final)}\n\n${siteConfig.signature}`;
        const escape = (s: string) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
        const paragraphs = text.split('\n').map(line => `<p>${escape(line)}</p>`).join('');
        const html = `<!doctype html><html lang="es"><meta charset="utf-8"><title>Para ${escape(siteConfig.recipient)}</title><style>body{background:#fff9fc;color:#651b40;font:20px/1.8 Georgia;max-width:700px;margin:60px auto;padding:30px;border:2px solid #ffd9e8}h1{font-size:40px}p{white-space:pre-wrap}</style><h1>Feliz Navidad</h1>${paragraphs}</html>`;
        const url = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Para-Maci-Navidad.html';
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        setSaved(true);
    }
    return <div className="final">
        <img className="fairy-lights" src={asset('decorations/fairy-lights.svg')} alt="Guirnalda de luces navideñas" />
        {!revealed && <p className="final-intro"><em>Un último lazo por desatar…</em>Este regalo guarda algo que no cabe en una caja.</p>}
        <SurpriseBox final onOpened={() => setRevealed(true)} />
        {revealed && <div className="christmas-reveal">
            <div className="final-dedication" ref={dedication} tabIndex={-1} aria-label="Tu regalo de Navidad">
                <img src={asset('decorations/bow-red.svg')} alt="" />
                <span>PARA TI, CON TODO MI CARIÑO</span>
                <h3>Lo más bonito es<br /><em>compartirlo contigo.</em></h3>
                <p>Los regalos se abren. Los momentos se quedan. Estos son algunos de los que quería guardar contigo.</p>
            </div>
            {!hasPhotos && <picture><source media="(max-width:600px)" srcSet={asset('hero/hero-mobile.webp')} /><img className="final-scene" src={asset('hero/hero-desktop.webp')} alt="Kitty junto a un árbol navideño y sus regalos" /></picture>}
            <PersonalContent day={24} includeLetter={false} />
            <div className="final-letter-heading"><Heart size={14} aria-hidden="true" /> UNAS PALABRAS PARA TI</div>
            <Letter text={personalLetter(24, letters.final)} />
            {previousDays.length > 0 && <><h3>Los detalles que ya son tuyos</h3><div className="final-recap">{previousDays.map(day => <figure key={day.id}><img loading="lazy" src={dayArt(day.id, day.character)} alt={day.title} /><figcaption>Día {day.id}</figcaption></figure>)}</div></>}
            {personalDay(24).songs.length === 0 && <Song second />}
            <button className="greeting-card" aria-expanded={cardOpen} onClick={() => setCardOpen(!cardOpen)}>
                <img src={art(`greeting-card/${cardOpen ? 'card-inner-frame' : 'card-cover'}`)} alt="Tarjeta navideña ilustrada" />
                <span>{cardOpen ? `Feliz Navidad, ${siteConfig.recipient}. ${copy.greeting}` : 'Abre tu tarjeta de Navidad'}</span>
            </button>
            <button className="primary" onClick={download}><Download size={18} />Conservar mi tarjeta</button>
            <p className="small" aria-live="polite">{saved ? 'Tu tarjeta se ha preparado para descargar.' : 'Una tarjeta HTML con tu carta, para guardar y abrir sin conexión.'}</p>
            <div className="final-goodnight"><img src={asset('characters/hk-hugging-heart.webp')} alt="Hello Kitty abrazando un corazón" loading="lazy" /><p>Feliz Navidad, {siteConfig.recipient}.</p><span>Que vengan muchos más momentos bonitos. ♡</span></div>
        </div>}
    </div>;
}
export default function Experience({ day, now, opened }: {
    day: Day;
    now: Date;
    opened: number[];
}) { const [hug, setHug] = useState(0); const personal = personalDay(day.id); return <div className={`experience day-${day.id}`}><span className="eyebrow">DICIEMBRE · DÍA {String(day.id).padStart(2, '0')}</span><h2>{personal.title || day.title}</h2>{personal.showOriginalExperience && <>{day.id === 1 && <Envelope text={personalLetter(1, letters.first)}/>} {day.id === 2 && <Hearts />}{day.id === 3 && personal.songs.length === 0 && <Song />}{day.id === 4 && <><div className="cocoa"><i /><i /><i /><div className="mug"><Heart fill="currentColor"/></div><div className="saucer"/></div><p className="message">{copy.cocoa}</p></>}{day.id === 5 && <Bouquet />}{day.id === 6 && <Envelope text={personalLetter(6, letters.sixth)}/>} {day.id === 7 && <Sky />}{day.id === 8 && <><div className={`hug-scene ${hug ? 'hugging' : ''}`} key={hug}><img src={asset('characters/hk-hugging-heart.webp')} alt="Hello Kitty abrazando un corazón de peluche"/>{hug > 0 && <div className="hug-hearts"><Heart /><Heart /><Heart /></div>}</div><button className="primary" onClick={() => setHug(hug + 1)}><Heart size={18}/>Recibir un abrazo</button><p aria-live="polite">{hug ? copy.hug.received : copy.hug.waiting}</p></>}{day.id === 9 && <Wish />}{day.id === 10 && personal.songs.length === 0 && <Song second/>}{day.id === 11 && <Jar />}{day.id === 12 && <SurpriseBox midpoint/>}{day.id === 13 && <Garden />}{day.id === 14 && !personal.media.some(item => item.type === 'photo') && <Album />}{day.id === 15 && <Puzzle />}{day.id === 16 && <Adventure />}{day.id === 17 && <Qualities />}{day.id === 18 && <><div className="night-scene"><img className="moon" src={art('starry-sky/crescent-moon')} alt="Luna entre estrellas"/><img className="sleeping" src={asset('characters/hk-sleeping-blanket.webp')} alt="Kitty acurrucada en una manta"/><span className="night-snow" aria-hidden="true">✧ · ✧ · ✧</span></div><p className="message">{copy.night}</p><a href={music.seasons.url} target="_blank" rel="noreferrer">Una canción para acompañar este momento <ExternalLink size={15}/></a></>}{day.id === 19 && <SurpriseBox />}{day.id === 20 && <Tree />}{day.id === 21 && <Sky connect/>}{day.id === 22 && <Vouchers />}{day.id === 23 && <><img className="day-illustration" src={asset('gifts/gift-stars-snow-special.svg')} alt="Un regalo especial aguarda la Navidad"/><p>{copy.lastWait}</p><Countdown now={now} target={unlockDate(24)}/></>}{day.id === 24 && <Final opened={opened}/>}</>}{(day.id !== 24 || !personal.showOriginalExperience) && <PersonalContent day={day.id} includeLetter={!personal.showOriginalExperience || ![1, 6].includes(day.id)}/>}</div>; }
