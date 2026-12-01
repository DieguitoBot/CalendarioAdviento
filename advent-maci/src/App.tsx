import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { Heart, Music2, Snowflake, Gift, Lock, Check, Stars, Mail, BookHeart } from 'lucide-react';
import { days, type Day } from './content/calendar';
import { siteConfig } from './content/siteConfig';
import { asset, dayArt } from './services/assets';
import { developmentClock, isUnlocked, countdown, unlockDate, type Clock } from './services/calendar';
import { validOpened } from './services/storage';
import { useSaved } from './hooks/useSaved';
import Modal from './components/Modal';
import { personalDay } from './services/personal';
const Experience = lazy(() => import('./experiences/Experience'));
const MusicPlayer = lazy(() => import('./components/MusicPlayer'));
function Counter({ now }: {
    now: Date;
}) { const time = countdown(now); const before = now < unlockDate(1); return <div className="countdown-strip"><div><Stars size={22}/><span>{time ? (before ? 'La magia está a punto de empezar' : 'La próxima sorpresa está en camino') : 'Un diciembre para volver a disfrutar'}<small>{time ? 'Cada día, un detalle preparado para ti.' : 'Tus regalos siguen aquí, sin fecha de despedida.'}</small></span></div>{time ? <div className="compact-clock">{Object.entries(time).map(([key, value]) => <div key={key}><strong>{String(value).padStart(2, '0')}</strong><span>{{ days: 'días', hours: 'horas', minutes: 'min', seconds: 'seg' }[key]}</span></div>)}</div> : <Heart />}</div>; }
export default function App({ clock }: {
    clock?: Clock;
}) {
    const reference = useMemo(() => clock ?? developmentClock(), [clock]);
    const [now, setNow] = useState(() => reference());
    const [entered, saveEntered] = useSaved('entered', false, v => typeof v === 'boolean');
    const [opening, setOpening] = useState(false);
    const [opened, saveOpened, storageFailed] = useSaved<number[]>('opened', [], validOpened);
    const [snow, saveSnow] = useSaved('snow', false, v => typeof v === 'boolean');
    const [ambient, saveAmbient] = useSaved('ambient', true, v => typeof v === 'boolean');
    const [selected, setSelected] = useState<Day | null>(null);
    const [panel, setPanel] = useState<'music' | 'memories' | null>(null);
    const [notice, setNotice] = useState('');
    const [secret, setSecret] = useState(false);
    const [visible, setVisible] = useState(!document.hidden);
    useEffect(() => { const timer = setInterval(() => setNow(reference()), 1000); const visibility = () => { setVisible(!document.hidden); if (!document.hidden)
        setNow(reference()); }; document.addEventListener('visibilitychange', visibility); return () => { clearInterval(timer); document.removeEventListener('visibilitychange', visibility); }; }, [reference]);
    useEffect(() => { if (!notice)
        return; const timer = setTimeout(() => setNotice(''), 6500); return () => clearTimeout(timer); }, [notice]);
    useEffect(() => { if (!opening)
        return; const timer = setTimeout(() => { saveEntered(true); setOpening(false); }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 20 : 1300); return () => clearTimeout(timer); }, [opening]);
    const visibleOpened = opened.filter(id => isUnlocked(id, now));
    function openDay(day: Day) { if (!isUnlocked(day.id, reference())) {
        setNotice(`Todavía falta un poquito. Esta sorpresa estará esperándote el ${day.id} de diciembre.`);
        return;
    } setSelected(day); if (!opened.includes(day.id))
        saveOpened([...opened, day.id]); }
    function discover() { const day = days.find(d => isUnlocked(d.id, now) && !opened.includes(d.id)); if (day)
        openDay(day);
    else {
        document.getElementById('calendario')?.scrollIntoView({ behavior: ambient ? 'smooth' : 'instant' });
        if (now < unlockDate(1))
            setNotice('Tu primer regalo te espera el 1 de diciembre. Ya falta poquito.');
    } }
    return <div className={`${ambient && visible ? '' : 'motion-off'} ${snow && visible ? 'snow-on' : ''}`}>
 <a className="skip-link" href="#calendario">Ir al calendario</a>
 {!entered ? <main className={`gift-intro ${opening ? 'opening' : ''}`}><span className="eyebrow">24 DAYS WITH MACI · DICIEMBRE {siteConfig.year}</span><div className="intro-sparkles" aria-hidden="true"><Stars /><Heart /><Stars /></div><p className="intro-handwriting">Tengo algo para ti</p><div className="intro-box"><img className="intro-box-base" src={asset('interactions/surprise-box/box-base.svg')} alt="Caja de regalo ilustrada"/><img className="intro-box-lid" src={asset('interactions/surprise-box/box-lid.svg')} alt="Un delicado lazo rojo"/><span className="gift-tag">Para {siteConfig.recipient}</span>{opening && <img className="intro-burst" src={asset('interactions/surprise-box/burst-hearts-stars.svg')} alt=""/>}</div><h1>Un poquito de magia,<br />preparada para ti.</h1><p>24 días. 24 detalles. Y muchas pequeñas sonrisas.</p><button className="primary" disabled={opening} onClick={() => setOpening(true)}><Gift size={19}/>{opening ? 'Abriendo tu regalo…' : 'Abrir mi regalo'}</button><button className="text-button" onClick={() => { saveEntered(true); setOpening(false); }}>Omitir animación</button><small>Hecho con cariño, para disfrutar sin prisa.</small></main> : <>
 <header className="site-header"><a className="brand" href="#inicio" aria-label="24 Days with Maci, inicio"><img src={asset('decorations/bow-red.svg')} alt="Lazo de Hello Kitty"/><span>24 Days <em>with Maci</em></span></a><nav aria-label="Navegación principal"><button aria-label="Mi cajita de recuerdos" onClick={() => setPanel('memories')}><BookHeart size={19}/><span>Mi cajita de recuerdos</span><b>{visibleOpened.length}/24</b></button><button className="music-nav" aria-label="Música" onClick={() => setPanel('music')}><Music2 size={19}/><span>Música</span></button><button className={`icon-button ${snow ? 'active' : ''}`} aria-label={snow ? 'Desactivar nieve' : 'Activar nieve'} aria-pressed={snow} onClick={() => saveSnow(!snow)}><Snowflake size={20}/></button></nav></header>
 <main id="inicio"><section className="hero"><picture><source media="(max-width: 639px)" srcSet={asset('hero/hero-mobile.webp')}/><img className="hero-art" src={asset('hero/hero-desktop.webp')} alt="Hello Kitty junto a un árbol rosa, regalos y una ventana nevada" fetchPriority="high"/></picture><div className="hero-copy"><span className="eyebrow"><Heart size={13}/> UN CALENDARIO HECHO CON CARIÑO</span><h1>Un diciembre<br />especial para ti,<br /><em>{siteConfig.recipient}.</em></h1><p>{siteConfig.welcome}.</p><button className="primary" onClick={discover}><Gift size={18}/>Descubrir mi sorpresa</button><span className="hero-footnote">24 pequeñas sorpresas · Del 1 al 24 de diciembre</span></div><button className="kitty-bow" aria-label="Tocar el lazo de Kitty" onClick={() => setNotice('Un pequeño corazón, solo para ti. ♡')}><Heart size={20}/></button></section>
 <div className="page-width"><Counter now={now}/><section id="calendario" className="calendar-section"><div className="section-heading"><div><span className="eyebrow">UN DÍA, UNA PEQUEÑA ALEGRÍA</span><h2>Tu diciembre, regalo a regalo</h2><p>Cada lazo guarda una sorpresa. Abre las que ya estén listas para ti.</p></div><div className="progress-note"><Heart size={19}/><span><strong>{visibleOpened.length} de 24</strong> detalles descubiertos</span><progress aria-label="Regalos realmente abiertos" max="24" value={visibleOpened.length}/></div></div><div className="legend"><span><span className="dot available"/>Listo para abrir</span><span><Check size={14}/>Ya descubierto</span><span><Lock size={13}/>Aún es un secretito</span></div><div className="gift-collection">{days.map(day => { const unlocked = isUnlocked(day.id, now), done = visibleOpened.includes(day.id); const state = done ? 'open' : day.special && unlocked ? 'special' : 'closed'; return <button className={`calendar-gift variant-${day.variant} ${day.special ? 'special-gift' : ''} ${unlocked ? 'unlocked' : 'locked'} ${done ? 'opened' : ''}`} key={day.id} aria-label={`Día ${day.id}${unlocked ? `: ${personalDay(day.id).title || day.title}` : ''}. ${done ? 'Abierto' : unlocked ? 'Disponible' : 'Bloqueado'}`} onClick={() => openDay(day)}><span className="day-number">{String(day.id).padStart(2, '0')}</span>{day.special && <span className="special-caption">{day.id === 24 ? 'Noche de Navidad' : 'Un detalle especial'}</span>}<img loading="lazy" src={asset(`gifts/gift-${day.variant}-${state}.svg`)} alt=""/><span className="gift-status">{done ? <><Check size={13}/>Descubierto</> : unlocked ? <><Heart size={13}/>Para ti</> : <><Lock size={12}/>{day.id} de diciembre</>}</span></button>; })}</div><div className="calendar-bottom"><img src={asset('decorations/christmas-branch.svg')} alt=""/><p>Si un día no vienes, no pasa nada.<br /><strong>Tus sorpresas se quedan aquí, esperándote.</strong></p><img src={asset('decorations/christmas-branch.svg')} alt=""/></div></section>
 <section className="memories-invite"><div className="memory-illustration"><img src={asset('interactions/memories/album-cover.svg')} alt="Álbum rosa de recuerdos"/><img className="washi" src={asset('interactions/memories/washi-tape-hearts.svg')} alt=""/></div><div><span className="eyebrow">PARA VOLVER A SONREÍR</span><h2>Mi cajita de recuerdos</h2><p>Las cartas, canciones y pequeños detalles que ya descubriste tienen un lugar especial aquí.</p><button className="secondary" onClick={() => setPanel('memories')}><BookHeart size={18}/>Abrir mi cajita <span>{visibleOpened.length}/24</span></button></div></section>
 <section className="companion"><button className="companion-kitty" aria-label="Saludar a Kitty" onClick={() => setNotice('Kitty te guarda un pequeño corazón. ♡')}><img src={asset('characters/hk-waving.webp')} alt="Hello Kitty saludándote"/></button><div><span className="eyebrow">UNA PEQUEÑA COMPAÑÍA</span><p>{siteConfig.companion}</p><button className="text-button secret" onClick={() => setSecret(!secret)}><Mail size={17}/>Un sobre pequeñito</button>{secret && <p className="secret-message reveal">A veces, un detalle pequeño dice mucho: qué bonito poder prepararte algo así.</p>}</div></section></div></main>
 <footer><img src={asset('decorations/bow-pink.svg')} alt=""/><p>Hecho con cariño, especialmente para {siteConfig.recipient}.</p><span>24 Days with Maci · Diciembre {siteConfig.year}</span><button className="text-button" aria-pressed={ambient} onClick={() => saveAmbient(!ambient)}>{ambient ? 'Pausar animaciones ambientales' : 'Activar animaciones ambientales'}</button></footer>
 {import.meta.env.DEV && <details className="dev-controls"><summary>Herramientas de desarrollo</summary><label>Simular fecha (solo desarrollo)<input type="date" defaultValue={new URLSearchParams(location.search).get('date') ?? ''} onChange={e => { const url = new URL(location.href); if (e.target.value)
            url.searchParams.set('date', e.target.value);
        else
            url.searchParams.delete('date'); location.href = url.toString(); }}/></label><button className="text-button" onClick={() => { saveEntered(false); }}>Ver regalo inicial</button></details>}
 </>}
 {snow && entered && <div className="snowfall" aria-hidden="true">{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ left: `${i * 5.7}%`, animationDelay: `-${i * .8}s`, animationDuration: `${12 + i % 5}s` }}/>)}</div>}
 <div className={`toast ${notice ? 'shown' : ''}`} role="status" aria-live="polite">{notice && <><Heart size={19}/><span>{notice}</span><button aria-label="Cerrar mensaje" onClick={() => setNotice('')}>×</button></>}</div>
 {storageFailed && <p className="storage-warning" role="status">Tu navegador no permite guardar el progreso. Puedes seguir disfrutando esta visita.</p>}
 {selected && <Modal wide title={`Día ${selected.id}: ${personalDay(selected.id).title || selected.title}`} onClose={() => setSelected(null)}><Suspense fallback={<p className="loading">Preparando tu sorpresa…</p>}><Experience key={selected.id} day={selected} now={now} opened={visibleOpened}/></Suspense><button className="text-button back-calendar" onClick={() => setSelected(null)}>Volver al calendario</button></Modal>}
 {panel && <Modal wide={panel === 'memories'} title={panel === 'music' ? 'Tu cajita musical' : 'Mi cajita de recuerdos'} onClose={() => setPanel(null)}>{panel === 'music' ? <Suspense fallback={<p>Preparando la música…</p>}><MusicPlayer /></Suspense> : <div className="memories-panel"><span className="eyebrow">TUS PEQUEÑOS TESOROS</span><h2>Mi cajita de recuerdos</h2><p>{visibleOpened.length} de 24 detalles descubiertos. Todos a tu ritmo.</p><progress max="24" value={visibleOpened.length} aria-label="Progreso de recuerdos"/>{visibleOpened.length === 0 ? <div className="empty-memories"><img src={asset('interactions/memories/album-cover.svg')} alt="Álbum esperando tus primeras sorpresas"/><p>Tu cajita empieza con el primer regalo que abras.</p></div> : <div className="memory-grid">{days.filter(d => visibleOpened.includes(d.id)).map(d => <button className="polaroid" key={d.id} onClick={() => { setPanel(null); openDay(d); }}><img loading="lazy" src={dayArt(d.id, d.character)} alt={personalDay(d.id).title || d.title}/><small>{d.id} de diciembre</small><strong>{personalDay(d.id).title || d.title}</strong><span>Volver a disfrutar</span></button>)}</div>}{visibleOpened.length > 0 && <p className="collection-decoration"><Heart fill="currentColor"/>Tu primer corazón de papel ya está en la colección.</p>}</div>}</Modal>}
 </div>;
}
