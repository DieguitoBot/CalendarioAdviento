import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX, ExternalLink } from 'lucide-react';
import { MusicBox } from '../services/audio';
import { useSaved } from '../hooks/useSaved';
import { music } from '../content/music';
import { asset } from '../services/assets';
export default function MusicPlayer() {
    const box = useRef<MusicBox | null>(null);
    const [playing, setPlaying] = useState(false);
    const [error, setError] = useState('');
    const [volume, saveVolume] = useSaved('volume', .35, v => typeof v === 'number' && v >= 0 && v <= 1);
    const [muted, saveMuted] = useSaved('muted', false, v => typeof v === 'boolean');
    useEffect(() => { box.current = new MusicBox(() => setPlaying(false)); const hide = () => { if (document.hidden) {
        box.current?.pause();
        setPlaying(false);
    } }; document.addEventListener('visibilitychange', hide); return () => { box.current?.dispose(); document.removeEventListener('visibilitychange', hide); }; }, []);
    useEffect(() => box.current?.setVolume(muted ? 0 : volume), [volume, muted]);
    async function toggle() { if (playing) {
        box.current?.pause();
        setPlaying(false);
    }
    else {
        try {
            await box.current?.play(muted ? 0 : volume);
            setPlaying(true);
        }
        catch {
            setError('No se pudo iniciar el sonido en este navegador. Puedes disfrutar las canciones desde sus enlaces.');
        }
    } }
    return <div className="music-panel"><span className="eyebrow">UN POQUITO DE MÚSICA</span><img className={playing ? 'record spinning' : 'record'} src={asset('interactions/music-player/vinyl-disc.svg')} alt="Disco ilustrado de la cajita musical"/><h3>{music.ambient.title}</h3><p>{music.ambient.artist}</p><p className="muted">{music.ambient.description}</p><div className="music-controls"><button className="primary" onClick={toggle}>{playing ? <Pause size={18}/> : <Play size={18}/>} {playing ? 'Pausar' : 'Reproducir'}</button><button className="icon-button" aria-label={muted ? 'Activar sonido' : 'Silenciar'} onClick={() => saveMuted(!muted)}>{muted ? <VolumeX /> : <Volume2 />}</button><input aria-label="Volumen" type="range" min="0" max="1" step=".05" value={volume} onChange={e => saveVolume(Number(e.target.value))}/></div>{error && <p role="status">{error}</p>}<hr /><p>También hay una canción para acompañarte:</p><a href={music.start.url} onClick={() => { box.current?.pause(); setPlaying(false); }} target="_blank" rel="noreferrer">{music.start.title} · {music.start.artist} <ExternalLink size={15}/></a><p className="small">Se abre en Spotify. Tú decides cuándo escucharla.</p></div>;
}
