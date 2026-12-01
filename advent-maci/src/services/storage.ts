import { siteConfig } from '../content/siteConfig';
export const storageKey = (key: string) => `maci-${siteConfig.year}:${key}`;
export function read<T>(key: string, fallback: T, valid: (v: unknown) => boolean = () => true): T {
    try {
        const value = JSON.parse(localStorage.getItem(storageKey(key)) ?? 'null');
        return value !== null && valid(value) ? value : fallback;
    }
    catch {
        return fallback;
    }
}
export function write(key: string, value: unknown): boolean { try {
    localStorage.setItem(storageKey(key), JSON.stringify(value));
    return true;
}
catch {
    return false;
} }
export const validOpened = (v: unknown) => Array.isArray(v) && new Set(v).size === v.length && v.every(x => Number.isInteger(x) && x >= 1 && x <= 24);
