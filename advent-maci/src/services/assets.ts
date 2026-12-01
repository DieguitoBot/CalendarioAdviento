const files = import.meta.glob('../../assets/**/*.{svg,webp}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
export function asset(path: string) { return files[`../../assets/${path}`] ?? ''; }
export function dayArt(id: number, character: string) { return asset(`days/day-${String(id).padStart(2, '0')}.webp`) || asset(`characters/hk-${character}.webp`); }
