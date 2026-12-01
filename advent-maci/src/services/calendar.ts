import { siteConfig } from '../content/siteConfig';
export type Clock = () => Date;
export const systemClock: Clock = () => new Date();
export function localDate(date: Date) {
    const parts = new Intl.DateTimeFormat('en-CA', { timeZone: siteConfig.timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(date);
    const get = (key: string) => Number(parts.find(p => p.type === key)?.value);
    return { year: get('year'), month: get('month'), day: get('day') };
}
const midnightCache = new Map<string, number>();

// Resolve midnight in the configured IANA zone, independent of the visitor's zone.
export function unlockDate(day: number) {
    const cacheKey = `${siteConfig.year}:${siteConfig.timeZone}:${day}`;
    const cached = midnightCache.get(cacheKey);
    if (cached !== undefined) return new Date(cached);
    const wallTime = Date.UTC(siteConfig.year, 11, day);
    let instant = wallTime;
    const formatter = new Intl.DateTimeFormat('en-CA', { timeZone: siteConfig.timeZone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
    for (let i = 0; i < 3; i++) {
        const parts = formatter.formatToParts(new Date(instant));
        const value = (type: string) => Number(parts.find(p => p.type === type)?.value);
        const represented = Date.UTC(value('year'), value('month') - 1, value('day'), value('hour'), value('minute'), value('second'));
        const correction = wallTime - represented;
        instant += correction;
        if (!correction)
            break;
    }
    midnightCache.set(cacheKey, instant);
    return new Date(instant);
}
export function isUnlocked(day: number, now: Date) { return day >= 1 && day <= 24 && now.getTime() >= unlockDate(day).getTime(); }
export function countdown(now: Date, target?: Date) {
    const next = target ?? Array.from({ length: 24 }, (_, i) => unlockDate(i + 1)).find(d => d > now);
    if (!next || now >= next)
        return null;
    const total = Math.max(0, Math.floor((next.getTime() - now.getTime()) / 1000));
    return { days: Math.floor(total / 86400), hours: Math.floor(total / 3600) % 24, minutes: Math.floor(total / 60) % 60, seconds: total % 60 };
}
export function developmentClock(): Clock {
    if (import.meta.env.DEV) {
        const value = new URLSearchParams(location.search).get('date');
        if (value && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
            const date = new Date(`${value}T12:00:00-05:00`);
            if (Number.isFinite(date.getTime()))
                return () => date;
        }
    }
    return systemClock;
}
