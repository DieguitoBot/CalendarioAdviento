import raw from '../content/personal.json';
import type { PersonalConfig } from '../content/personalTypes';

const config = raw as PersonalConfig;
const media = import.meta.glob('../../assets/personal/**/*.{webp,jpg,jpeg,png,avif,mp4,webm,mp3,m4a,ogg,wav,vtt}', {
  eager: true, query: '?url', import: 'default',
}) as Record<string, string>;
const letters = import.meta.glob('../../assets/personal/letters/**/*.{txt,md}', {
  eager: true, query: '?raw', import: 'default',
}) as Record<string, string>;

export function personalDay(day: number) {
  return config.days[String(day)];
}
export function personalAsset(path: string | undefined) {
  return path ? media[`../../assets/${path}`] ?? '' : '';
}
export function personalLetter(day: number, fallback = '') {
  const letter = personalDay(day)?.letter;
  if (!letter?.approvedForPublication) return fallback;
  if (letter.src) return letters[`../../assets/${letter.src}`] ?? fallback;
  return letter.text ?? fallback;
}
