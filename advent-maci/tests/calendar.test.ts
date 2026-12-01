import {describe,it,expect,vi,afterEach} from 'vitest';
import {days} from '../src/content/calendar';
import {isUnlocked,countdown,localDate,unlockDate} from '../src/services/calendar';
import {read,write,storageKey,validOpened} from '../src/services/storage';
import {existsSync,readFileSync} from 'node:fs';
import {resolve} from 'node:path';
afterEach(()=>vi.unstubAllGlobals());
describe('24 pequeñas sorpresas',()=>{
 it('tiene exactamente 24 identificadores únicos y consecutivos',()=>{expect(days).toHaveLength(24);expect(new Set(days.map(d=>d.id)).size).toBe(24);expect(days.map(d=>d.id)).toEqual(Array.from({length:24},(_,i)=>i+1));});
 it('mantiene todo bloqueado antes del primer día',()=>{for(const day of days)expect(isUnlocked(day.id,new Date('2026-12-01T04:59:59.999Z'))).toBe(false);});
 it('abre el día 1 exactamente a medianoche en Lima',()=>{expect(isUnlocked(1,new Date('2026-12-01T05:00:00Z'))).toBe(true);expect(isUnlocked(2,new Date('2026-12-01T05:00:00Z'))).toBe(false);});
 it('utiliza America/Lima aunque UTC ya sea diciembre',()=>{expect(localDate(new Date('2026-12-01T02:00:00Z'))).toEqual({year:2026,month:11,day:30});});
 it.each([2,8,12,24])('respeta ambos lados de medianoche del día %i',day=>{expect(isUnlocked(day,new Date(unlockDate(day).getTime()-1))).toBe(false);expect(isUnlocked(day,unlockDate(day))).toBe(true);expect(isUnlocked(day,new Date(unlockDate(day).getTime()+1))).toBe(true);});
 it('permite recuperar días anteriores sin abrirlos en orden',()=>{const now=new Date('2026-12-12T17:00:00Z');expect(isUnlocked(1,now)).toBe(true);expect(isUnlocked(11,now)).toBe(true);expect(isUnlocked(13,now)).toBe(false);});
 it('el 24 están todos disponibles',()=>{for(const d of days)expect(isUnlocked(d.id,new Date('2026-12-24T05:00:00Z'))).toBe(true);});
 it('conserva disponibilidad después de diciembre',()=>{for(const d of days)expect(isUnlocked(d.id,new Date('2027-02-01T00:00:00Z'))).toBe(true);});
 it('no acepta días fuera del calendario',()=>{expect(isUnlocked(0,new Date('2027-01-01'))).toBe(false);expect(isUnlocked(25,new Date('2027-01-01'))).toBe(false);});
 it('cuenta hasta el inicio y no devuelve números negativos',()=>{expect(countdown(new Date('2026-12-01T04:59:59Z'))).toEqual({days:0,hours:0,minutes:0,seconds:1});expect(countdown(new Date('2027-01-01'))).toBeNull();expect(countdown(new Date('2026-12-24T05:00:00Z'))).toBeNull();});
 it('el contador del 23 termina correctamente',()=>{expect(countdown(new Date('2026-12-24T04:59:59Z'),unlockDate(24))?.seconds).toBe(1);expect(countdown(new Date('2026-12-24T05:00:00Z'),unlockDate(24))).toBeNull();});
});
describe('persistencia y privacidad',()=>{
 function storage(){const values=new Map<string,string>();vi.stubGlobal('localStorage',{getItem:(k:string)=>values.get(k)??null,setItem:(k:string,v:string)=>values.set(k,v)});return values;}
 it('recupera progreso y decoraciones al volver a leer',()=>{storage();expect(write('opened',[1,5])).toBe(true);expect(read('opened',[],validOpened)).toEqual([1,5]);write('tree',['heart',null]);expect(read('tree',[])).toEqual(['heart',null]);});
 it('tolera JSON corrupto y valores inesperados',()=>{const values=storage();values.set(storageKey('opened'),'no-json');expect(read('opened',[],validOpened)).toEqual([]);values.set(storageKey('opened'),'[99]');expect(read('opened',[],validOpened)).toEqual([]);});
 it('tolera almacenamiento deshabilitado',()=>{vi.stubGlobal('localStorage',{getItem:()=>{throw Error();},setItem:()=>{throw Error();}});expect(read('opened',[])).toEqual([]);expect(write('opened',[1])).toBe(false);});
 it('separa los datos de cada año',()=>expect(storageKey('wish')).toBe('maci-2026:wish'));
});
describe('originales de Antigravity',()=>{
 it('todas las rutas registradas existen y conservan su tamaño',()=>{const manifest=JSON.parse(readFileSync(resolve('design/ASSETS_MANIFEST.json'),'utf8'));const visit=(v:any)=>{if(Array.isArray(v))v.forEach(visit);else if(v&&typeof v==='object'){if(v.path){expect(existsSync(v.path),v.path).toBe(true);expect(readFileSync(v.path).length,v.path).toBe(v.sizeBytes);}else Object.values(v).forEach(visit);}};visit(manifest.assets);});
});
