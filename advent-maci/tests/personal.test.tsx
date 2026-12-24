import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { readFileSync } from 'node:fs';
import { validatePersonal, validPersonalPath, personalReferences } from '../scripts/personal-schema.mjs';
import { claimPlayback, releasePlayback, stopPlayback } from '../src/services/playback';
import type { PersonalDay } from '../src/content/personalTypes';

const fixture = vi.hoisted(() => ({ day: null as PersonalDay | null }));
vi.mock('../src/services/personal', () => ({
  personalDay: () => fixture.day,
  personalAsset: (path: string) => `/test/${path}`,
  personalLetter: () => fixture.day?.letter?.text || '',
}));
vi.mock('../src/services/assets', () => ({ asset: (path: string) => `/illustrations/${path}` }));
import PersonalContent from '../src/components/personal/PersonalContent';

const baseline = () => JSON.parse(readFileSync('src/content/personal.json', 'utf8'));
beforeEach(() => { fixture.day = baseline().days['24']; stopPlayback(); });

describe('Configuración del propietario', () => {
  it('define los 24 días y las seis fotos autorizadas del último regalo', () => {
    const config = baseline();
    expect(validatePersonal(config)).toEqual([]);
    expect(Object.keys(config.days)).toHaveLength(24);
    expect([...personalReferences(config)]).toHaveLength(6);
    expect(config.days['24'].media.every(item => item.type === 'photo' && item.approvedForPublication)).toBe(true);
  });
  it('admite varios medios, mensajes, canciones y una carta en el mismo día', () => {
    const config = baseline();
    config.days['24'].messages = ['Una nota', 'Otra nota'];
    config.days['24'].media = [
      { id: 'foto', type: 'photo', src: 'personal/photos/recuerdo.webp', title: 'Un momento', alt: 'Un paisaje', approvedForPublication: true },
      { id: 'video', type: 'video', src: 'personal/videos/saludo.mp4', title: 'Un saludo', captions: 'personal/videos/saludo.vtt', approvedForPublication: true },
      { id: 'voz', type: 'audio', src: 'personal/audio/nota.mp3', title: 'Unas palabras', approvedForPublication: true },
    ];
    config.days['24'].songs = [{ id: 'cancion', title: 'Una canción', artist: 'Su artista', url: 'https://open.spotify.com/track/ejemplo' }];
    config.days['24'].letter = { src: 'personal/letters/navidad.txt', approvedForPublication: true };
    expect(validatePersonal(config)).toEqual([]);
    expect(personalReferences(config).size).toBe(5);
  });
  it('rechaza recursos sin autorización y días desconocidos', () => {
    const config = baseline();
    config.days['24'].media = [{ id: 'foto', type: 'photo', src: 'personal/photos/privada.webp', title: 'Foto', alt: 'Foto', approvedForPublication: false }];
    expect(validatePersonal(config).join(' ')).toContain('autorización');
    config.days['25'] = config.days['24'];
    expect(validatePersonal(config).join(' ')).toContain('exactamente');
  });
  it('rechaza rutas que salen de personal, formatos incorrectos y URLs externas como archivos', () => {
    for (const path of ['personal/photos/../../secreto.webp', 'https://example.com/foto.webp', '/etc/passwd', 'personal/videos/foto.webp', 'personal/photos/foto.html']) {
      expect(validPersonalPath(path, 'photo')).toBe(false);
    }
  });
  it('solo permite giros de cuarto de vuelta en fotografías', () => {
    const config = baseline();
    config.days['24'].media[0].rotation = 45;
    expect(validatePersonal(config).join(' ')).toContain('rotation');
    config.days['24'].media[0].rotation = 90;
    expect(validatePersonal(config)).toEqual([]);
    config.days['24'].media[0].type = 'video';
    expect(validatePersonal(config).join(' ')).toContain('rotation');
  });
  it('rechaza canciones ejecutables e identificadores duplicados', () => {
    const config = baseline();
    config.days['1'].songs = [{ id: 'x', title: 'Tema', artist: 'Artista', url: 'javascript:alert(1)' }];
    expect(validatePersonal(config).length).toBeGreaterThan(0);
    const photo = { id: 'x', type: 'photo', src: 'personal/photos/foto.webp', title: 'Foto', alt: 'Foto', approvedForPublication: true };
    config.days['1'].songs = [];
    config.days['1'].media = [photo, photo];
    expect(validatePersonal(config).join(' ')).toContain('único');
  });
  it('permite sustituir o eliminar el contenido original desde la configuración', () => {
    const config = baseline();
    config.days['5'].showOriginalExperience = false;
    config.days['5'].messages = ['Un mensaje nuevo'];
    config.days['24'].letter = { text: 'Carta nueva', approvedForPublication: true };
    expect(validatePersonal(config)).toEqual([]);
    config.days['5'].messages = [];
    config.days['24'].letter = null;
    expect(validatePersonal(config)).toEqual([]);
  });
});

describe('Presentación personal reutilizable', () => {
  it('prepara una Polaroid ilustrada del día 24 sin inventar fotos', () => {
    fixture.day!.media = [];
    const html = renderToStaticMarkup(<PersonalContent day={24} />);
    expect(html).toContain('personal-polaroid');
    expect(html).toContain('Ilustración del calendario');
    expect(html).toContain('Hello Kitty');
  });
  it('renderiza multimedia con controles, carga diferida y sin autoplay', () => {
    fixture.day!.media = [
      { id: 'f', type: 'photo', src: 'personal/photos/f.webp', title: 'Foto', alt: 'Descripción', approvedForPublication: true },
      { id: 'v', type: 'video', src: 'personal/videos/v.mp4', title: 'Video', approvedForPublication: true },
      { id: 'a', type: 'audio', src: 'personal/audio/a.mp3', title: 'Audio', transcript: 'Texto del audio', approvedForPublication: true },
    ];
    const html = renderToStaticMarkup(<PersonalContent day={24} />);
    expect(html).toContain('<video');
    expect(html).toContain('<audio');
    expect(html.match(/preload="none"/g)).toHaveLength(2);
    expect(html).toContain('loading="lazy"');
    expect(html).not.toMatch(/autoplay/i);
    expect(html).toContain('Texto del audio');
  });
  it('trata los mensajes y cartas como texto, no como HTML ejecutable', () => {
    fixture.day!.messages = ['<script>alert(1)</script>'];
    fixture.day!.letter = { text: '<img src=x onerror=alert(1)>', approvedForPublication: true };
    const html = renderToStaticMarkup(<PersonalContent day={24} />);
    expect(html).toContain('&lt;script&gt;');
    expect(html).not.toContain('<script>');
    expect(html).toContain('&lt;img');
  });
});

describe('Una sola reproducción a la vez', () => {
  it('pausa el medio anterior sin liberar por error al nuevo', () => {
    const first = {}, second = {}, pauseFirst = vi.fn(() => releasePlayback(first)), pauseSecond = vi.fn();
    claimPlayback(first, pauseFirst);
    claimPlayback(second, pauseSecond);
    expect(pauseFirst).toHaveBeenCalledOnce();
    stopPlayback();
    expect(pauseSecond).toHaveBeenCalledOnce();
  });
});
