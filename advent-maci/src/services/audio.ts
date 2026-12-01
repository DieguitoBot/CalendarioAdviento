import { claimPlayback, releasePlayback } from './playback';
// Original pentatonic composition; no recordings, external streams or samples.
export class MusicBox {
    constructor(private onPaused?: () => void) {}
    private context?: AudioContext;
    private gain?: GainNode;
    private timer?: ReturnType<typeof setInterval>;
    private step = 0;
    private notes = [523.25, 659.25, 783.99, 1046.5, 880, 783.99, 659.25, 587.33, 523.25, 783.99, 659.25, 587.33, 659.25, 783.99, 523.25, 0];
    async play(volume: number) { this.context ??= new AudioContext(); this.gain ??= this.context.createGain(); this.gain.connect(this.context.destination); this.setVolume(volume); await this.context.resume(); if (this.timer)
        return; claimPlayback(this, () => { this.pause(); this.onPaused?.(); }); this.note(); this.timer = setInterval(() => this.note(), 700); }
    private note() { const c = this.context!, frequency = this.notes[this.step++ % this.notes.length]; if (!frequency)
        return; const oscillator = c.createOscillator(), envelope = c.createGain(); oscillator.type = 'sine'; oscillator.frequency.value = frequency; envelope.gain.setValueAtTime(0, c.currentTime); envelope.gain.linearRampToValueAtTime(.22, c.currentTime + .015); envelope.gain.exponentialRampToValueAtTime(.001, c.currentTime + 1.5); oscillator.connect(envelope); envelope.connect(this.gain!); oscillator.start(); oscillator.stop(c.currentTime + 1.6); oscillator.onended = () => { oscillator.disconnect(); envelope.disconnect(); }; }
    setVolume(v: number) { if (this.gain && this.context)
        this.gain.gain.setTargetAtTime(v * .35, this.context.currentTime, .05); }
    pause() { releasePlayback(this); clearInterval(this.timer); this.timer = undefined; void this.context?.suspend(); }
    dispose() { this.pause(); void this.context?.close(); }
}
