type Playback = { owner: object; pause: () => void };
let current: Playback | undefined;

// Un único sonido a la vez, incluidos videos, notas de voz y cajita musical.
export function claimPlayback(owner: object, pause: () => void) {
  const previous = current;
  current = { owner, pause };
  if (previous && previous.owner !== owner) previous.pause();
}
export function releasePlayback(owner: object) {
  if (current?.owner === owner) current = undefined;
}
export function stopPlayback() {
  const previous = current;
  current = undefined;
  previous?.pause();
}
