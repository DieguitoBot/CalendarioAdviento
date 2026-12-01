const ts=require(process.env.TYPESCRIPT_PATH || 'typescript');
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const cache={};function load(file){const path=require('node:path');file=path.resolve(file);if(cache[file])return cache[file];const module={exports:{}};cache[file]=module.exports;let source=fs.readFileSync(file,'utf8').replaceAll('import.meta.env.DEV','false');const js=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;const fn=vm.runInThisContext(`(function(require,module,exports){${js}\n})`,{filename:file});fn(id=>load(path.resolve(path.dirname(file),id+'.ts')),module,module.exports);cache[file]=module.exports;return module.exports;}
const {days}=load('src/content/calendar.ts');const {isUnlocked,unlockDate,countdown,localDate}=load('src/services/calendar.ts');const {read,write,storageKey,validOpened}=load('src/services/storage.ts');let passed=0;function check(name,fn){fn();passed++;console.log('PASS',name);}
check('24 días únicos y consecutivos',()=>{assert.equal(days.length,24);assert.equal(new Set(days.map(d=>d.id)).size,24);assert.deepEqual(days.map(d=>d.id),Array.from({length:24},(_,i)=>i+1));});
check('Antes del inicio están todos bloqueados',()=>days.forEach(d=>assert.equal(isUnlocked(d.id,new Date('2026-12-01T04:59:59.999Z')),false)));
for(const day of [1,2,8,12,24])check(`Medianoche de Lima, día ${day}`,()=>{const boundary=unlockDate(day);assert.equal(isUnlocked(day,new Date(+boundary-1)),false);assert.equal(isUnlocked(day,boundary),true);assert.equal(isUnlocked(day,new Date(+boundary+1)),true);});
check('Diferencia entre UTC y America/Lima',()=>assert.deepEqual(localDate(new Date('2026-12-01T02:00:00Z')),{year:2026,month:11,day:30}));
check('Días anteriores disponibles y futuros bloqueados',()=>{for(const d of days)assert.equal(isUnlocked(d.id,new Date('2026-12-12T17:00:00Z')),d.id<=12);});
check('El 24 se desbloquean todos',()=>days.forEach(d=>assert.equal(isUnlocked(d.id,new Date('2026-12-24T05:00:00Z')),true)));
check('Disponibilidad después de diciembre',()=>days.forEach(d=>assert.equal(isUnlocked(d.id,new Date('2027-02-01T00:00:00Z')),true)));
check('Contador antes del inicio',()=>assert.deepEqual(countdown(new Date('2026-12-01T04:59:59Z')),{days:0,hours:0,minutes:0,seconds:1}));
check('Contadores sin valores negativos al terminar',()=>{assert.equal(countdown(new Date('2026-12-24T05:00:00Z')),null);assert.equal(countdown(new Date('2027-02-01')),null);assert.equal(countdown(new Date('2026-12-24T05:00:00Z'),unlockDate(24)),null);});
check('No acepta días fuera de rango',()=>{assert.equal(isUnlocked(0,new Date('2027-01-01')),false);assert.equal(isUnlocked(25,new Date('2027-01-01')),false);});
const values=new Map();global.localStorage={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)};
check('Guarda y recupera progreso',()=>{assert.equal(write('opened',[1,5]),true);assert.deepEqual(read('opened',[],validOpened),[1,5]);});
check('Guarda y recupera decoraciones',()=>{write('tree',['heart',null,'bow']);assert.deepEqual(read('tree',[]),['heart',null,'bow']);});
check('Tolera progreso corrupto',()=>{values.set(storageKey('opened'),'bad-json');assert.deepEqual(read('opened',[],validOpened),[]);values.set(storageKey('opened'),'[99]');assert.deepEqual(read('opened',[],validOpened),[]);});
check('Tolera almacenamiento deshabilitado',()=>{global.localStorage={getItem(){throw Error();},setItem(){throw Error();}};assert.deepEqual(read('opened',[]),[]);assert.equal(write('opened',[1]),false);});
console.log(`${passed} comprobaciones de lógica pasaron (Node + TypeScript local; no Vitest).`);
fs.writeFileSync('reports/offline-logic.txt',`${passed} comprobaciones de lógica pasaron usando Node y TypeScript ${ts.version}. No es una ejecución de Vitest.\n`);
