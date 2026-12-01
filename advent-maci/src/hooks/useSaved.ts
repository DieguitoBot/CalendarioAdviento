import { useState } from 'react';
import { read, write } from '../services/storage';
export function useSaved<T>(key: string, initial: T, valid?: (v: unknown) => boolean) {
    const [value, setValue] = useState<T>(() => read(key, initial, valid));
    const [failed, setFailed] = useState(false);
    function save(next: T) { setValue(next); setFailed(!write(key, next)); }
    return [value, save, failed] as const;
}
