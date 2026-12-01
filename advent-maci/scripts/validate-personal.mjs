import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { resolve, relative } from 'node:path';
import { validatePersonal, personalReferences } from './personal-schema.mjs';

const root = resolve(import.meta.dirname, '..');
let config;
try { config = JSON.parse(readFileSync(resolve(root, 'src/content/personal.json'), 'utf8')); }
catch { console.error('No se pudo leer personal.json. Revisa sus comillas y comas.'); process.exit(1); }
const errors = validatePersonal(config);
if (!errors.length) {
  const references = personalReferences(config);
  for (const path of references) if (!existsSync(resolve(root, 'assets', path))) errors.push(`No existe el recurso: assets/${path}`);
  function walk(directory) {
    if (!existsSync(directory)) return;
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const full = resolve(directory, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name !== '.gitkeep' && !references.has(relative(resolve(root, 'assets'), full))) {
        errors.push(`Archivo personal sin referencia autorizada: ${relative(root, full)}. Retíralo antes de compilar.`);
      }
    }
  }
  for (const kind of ['photos', 'videos', 'audio', 'letters']) walk(resolve(root, 'assets/personal', kind));
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('Personalización válida: 24 días; archivos existentes y autorizados.');
