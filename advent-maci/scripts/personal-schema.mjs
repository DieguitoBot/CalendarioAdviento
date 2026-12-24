const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const extensions = {
  photo: ['webp', 'jpg', 'jpeg', 'png', 'avif'],
  video: ['mp4', 'webm'], audio: ['mp3', 'm4a', 'ogg', 'wav'],
  letter: ['txt', 'md'], captions: ['vtt'],
};
export function validPersonalPath(path, type) {
  if (typeof path !== 'string' || !/^personal\/(photos|videos|audio|letters)\/[a-zA-Z0-9][a-zA-Z0-9._/-]*$/.test(path)) return false;
  if (path.split('/').some(part => part === '.' || part === '..')) return false;
  const directory = { photo: 'photos', video: 'videos', audio: 'audio', letter: 'letters', captions: 'videos' }[type];
  return path.startsWith(`personal/${directory}/`) && extensions[type]?.includes(path.split('.').pop());
}
export function validatePersonal(config) {
  const errors = [];
  if (!object(config) || config.schemaVersion !== 1 || !object(config.days)) return ['Configuración personal: se necesita schemaVersion 1 y days.'];
  const keys = Object.keys(config.days);
  if (keys.length !== 24 || keys.some(key => !/^(?:[1-9]|1[0-9]|2[0-4])$/.test(key))) errors.push('Deben existir exactamente los días 1 a 24.');
  for (let day = 1; day <= 24; day++) {
    const value = config.days[String(day)], prefix = `Día ${day}`;
    if (!object(value)) { errors.push(`${prefix}: configuración ausente.`); continue; }
    if (value.title !== null && typeof value.title !== 'string') errors.push(`${prefix}: title debe ser texto o null.`);
    if (typeof value.showOriginalExperience !== 'boolean') errors.push(`${prefix}: showOriginalExperience debe ser true o false.`);
    if (value.galleryTitle !== undefined && typeof value.galleryTitle !== 'string') errors.push(`${prefix}: galleryTitle debe ser texto.`);
    if (!Array.isArray(value.messages) || value.messages.some(message => typeof message !== 'string')) errors.push(`${prefix}: messages debe ser una lista de textos.`);
    if (!Array.isArray(value.media)) errors.push(`${prefix}: media debe ser una lista.`);
    const ids = new Set();
    for (const item of Array.isArray(value.media) ? value.media : []) {
      if (!object(item)) { errors.push(`${prefix}: recurso inválido.`); continue; }
      if (typeof item.id !== 'string' || !item.id || ids.has(item.id)) errors.push(`${prefix}: cada recurso necesita un id único.`);
      ids.add(item.id);
      if (!validPersonalPath(item.src, item.type)) errors.push(`${prefix}, ${item.id}: ruta o formato multimedia inválido.`);
      if (item.approvedForPublication !== true) errors.push(`${prefix}, ${item.id}: falta autorización de publicación (approvedForPublication: true).`);
      if (typeof item.title !== 'string' || !item.title.trim()) errors.push(`${prefix}, ${item.id}: falta title.`);
      if (item.type === 'photo' && (typeof item.alt !== 'string' || !item.alt.trim())) errors.push(`${prefix}, ${item.id}: falta alt para la fotografía.`);
      if (item.rotation !== undefined && (item.type !== 'photo' || ![90, 180, 270].includes(item.rotation))) errors.push(`${prefix}, ${item.id}: rotation debe ser 90, 180 o 270 y solo se admite en fotos.`);
      for (const field of ['caption', 'transcript']) if (item[field] !== undefined && typeof item[field] !== 'string') errors.push(`${prefix}, ${item.id}: ${field} debe ser texto.`);
      if (item.poster && !validPersonalPath(item.poster, 'photo')) errors.push(`${prefix}: poster inválido.`);
      if (item.captions && !validPersonalPath(item.captions, 'captions')) errors.push(`${prefix}: subtítulos inválidos.`);
    }
    if (!Array.isArray(value.songs)) errors.push(`${prefix}: songs debe ser una lista.`);
    const songIds = new Set();
    for (const song of Array.isArray(value.songs) ? value.songs : []) {
      if (!object(song)) { errors.push(`${prefix}: canción inválida.`); continue; }
      let safe = false;
      try { const url = new URL(song.url); safe = url.protocol === 'https:' && !url.username && !url.password; } catch { /* validated below */ }
      if (!safe || ['title', 'artist', 'id'].some(key => typeof song[key] !== 'string' || !song[key].trim()) || songIds.has(song.id) || (song.dedication !== undefined && typeof song.dedication !== 'string')) errors.push(`${prefix}: canción incompleta, id duplicado o enlace no HTTPS.`);
      songIds.add(song.id);
    }
    if (value.letter !== null) {
      const letter = value.letter;
      if (!object(letter) || letter.approvedForPublication !== true ||
          (typeof letter.text !== 'string' && !validPersonalPath(letter.src, 'letter')) ||
          (letter.src && !validPersonalPath(letter.src, 'letter')) ||
          (letter.src && typeof letter.text === 'string')) errors.push(`${prefix}: carta inválida; elige text o src y autoriza su publicación.`);
    }
  }
  return errors;
}
export function personalReferences(config) {
  const paths = new Set();
  for (const value of Object.values(config.days)) {
    for (const item of value.media) {
      paths.add(item.src);
      if (item.poster) paths.add(item.poster);
      if (item.captions) paths.add(item.captions);
    }
    if (value.letter?.src) paths.add(value.letter.src);
  }
  return paths;
}
