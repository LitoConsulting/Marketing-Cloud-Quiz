'use client';

// Tiny synthesized sound effects for the big screen. No audio files to host,
// and browsers only allow audio after a click, hence the explicit enable toggle.

let ctx: AudioContext | null = null;

function audio(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
  }
  return ctx;
}

export async function unlockAudio(): Promise<boolean> {
  const c = audio();
  if (!c) return false;
  if (c.state === 'suspended') await c.resume();
  return c.state === 'running';
}

// Rooms with projector speakers are noisy; the per-sound volumes below are relative
const MASTER_VOLUME = 2;

function tone(freq: number, start: number, duration: number, type: OscillatorType = 'sine', relVolume = 0.18) {
  const volume = Math.min(0.5, relVolume * MASTER_VOLUME);
  const c = audio();
  if (!c || c.state !== 'running') return;
  const t0 = c.currentTime + start;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(volume, t0 + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  osc.connect(gain).connect(c.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.05);
}

export const sounds = {
  tick: () => tone(880, 0, 0.08, 'square', 0.06),
  timeUp: () => {
    tone(330, 0, 0.25, 'sawtooth', 0.12);
    tone(220, 0.22, 0.4, 'sawtooth', 0.12);
  },
  reveal: () => [523, 659, 784].forEach((f, i) => tone(f, i * 0.09, 0.35, 'triangle')),
  whoosh: () => tone(392, 0, 0.3, 'triangle', 0.12),
  podium: () => [392, 523, 659].forEach((f, i) => tone(f, i * 0.12, 0.4, 'triangle')),
  winner: () =>
    [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * 0.14, i === 5 ? 0.9 : 0.3, 'triangle', 0.2)),
  join: () => tone(1175, 0, 0.12, 'sine', 0.08),
  // Christmas theme: chorus of "Jingle Bells" (James Lord Pierpont, 1857, public domain) over sleigh bells
  jingle: () => {
    const q = 0.24;
    const E = 659, G = 784, C = 523, D = 587;
    const melody: [number, number][] = [
      [E, q], [E, q], [E, 2 * q],
      [E, q], [E, q], [E, 2 * q],
      [E, q], [G, q], [C, 1.5 * q], [D, 0.5 * q], [E, 4 * q],
    ];
    let t = 0;
    for (const [f, d] of melody) {
      tone(f, t, Math.max(0.18, d * 0.9), 'triangle', 0.2);
      t += d;
    }
    sleighBells(0, t);
  },
  sleighBells: () => sleighBells(0, 1.2),
};

function sleighBells(start: number, duration: number) {
  for (let t = start; t < start + duration; t += 0.11) {
    const f = 2600 + Math.random() * 900;
    tone(f, t, 0.07, 'sine', 0.06);
    tone(f * 1.5, t + 0.02, 0.05, 'sine', 0.035);
  }
}
