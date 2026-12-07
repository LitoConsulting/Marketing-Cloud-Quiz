'use client';

// Sound for the big screen. Each theme can point events at audio files (public/sounds/<theme>/)
// and set lobby music; any event without a file, or whose file fails to load, falls back to
// the small synthesized sounds below. Browsers only allow audio after a click, hence the
// explicit enable toggle on /present.

export type SoundEvent =
  | 'enabled' // the host switched sound on: confirms audio reaches the speakers
  | 'join'
  | 'questionStart'
  | 'tick'
  | 'timeUp'
  | 'reveal'
  | 'halfway'
  | 'podium' // 3rd and 2nd place
  | 'winner'
  | 'finale'; // final podium

export interface SoundSet {
  // One file, or several played back to back (e.g. "Ho ho ho" then a fanfare)
  files?: Partial<Record<SoundEvent, string | string[]>>;
  // Relative volume per event file, 1 = as recorded
  fileVolume?: Partial<Record<SoundEvent, number>>;
  synth: 'classic' | 'christmas';
  // Looping background music in the lobby and on the final podium
  music?: { src: string; volume: number };
}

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

function running(): AudioContext | null {
  const c = audio();
  return c && c.state === 'running' ? c : null;
}

export async function unlockAudio(): Promise<boolean> {
  const c = audio();
  if (!c) return false;
  if (c.state === 'suspended') await c.resume();
  return c.state === 'running';
}

// ─── Sample files ──────────────────────────────────────────────────────────────

const buffers = new Map<string, AudioBuffer | null>(); // null = failed, use synth
const loading = new Map<string, Promise<void>>();

function fileList(set: SoundSet, event: SoundEvent): string[] {
  const f = set.files?.[event];
  return f ? (Array.isArray(f) ? f : [f]) : [];
}

/** Fetch and decode a theme's files. Safe to call repeatedly; each URL loads once. */
export function preloadSounds(set: SoundSet): Promise<void> {
  const c = audio();
  if (!c) return Promise.resolve();
  const urls = Object.keys(set.files ?? {}).flatMap((e) => fileList(set, e as SoundEvent));
  return Promise.all(
    urls.map((url) => {
      if (buffers.has(url)) return;
      if (!loading.has(url)) {
        loading.set(
          url,
          fetch(url)
            .then((r) => {
              if (!r.ok) throw new Error(`${r.status}`);
              return r.arrayBuffer();
            })
            .then((data) => c.decodeAudioData(data))
            .then((buf) => void buffers.set(url, buf))
            .catch(() => void buffers.set(url, null))
        );
      }
      return loading.get(url);
    })
  ).then(() => undefined);
}

/** Play the files for an event back to back. Returns false if any file is not ready. */
function playFiles(set: SoundSet, event: SoundEvent): boolean {
  const c = running();
  const urls = fileList(set, event);
  if (!c || urls.length === 0) return false;
  const bufs = urls.map((u) => buffers.get(u));
  if (bufs.some((b) => !b)) return false;
  const gain = c.createGain();
  gain.gain.value = Math.min(2, (set.fileVolume?.[event] ?? 1) * 0.9);
  gain.connect(c.destination);
  let t = c.currentTime + 0.01;
  for (const buf of bufs as AudioBuffer[]) {
    const src = c.createBufferSource();
    src.buffer = buf;
    src.connect(gain);
    src.start(t);
    t += buf.duration;
  }
  return true;
}

export function playSound(set: SoundSet, event: SoundEvent) {
  if (!running()) return;
  if (playFiles(set, event)) return;
  synthFor(set.synth, event)();
}

// ─── Background music ─────────────────────────────────────────────────────────

let music: { el: HTMLAudioElement; gain: GainNode; src: string } | null = null;
let musicTimer: ReturnType<typeof setTimeout> | null = null;

/** Start (or keep playing) looping music, fading in. A missing file just stays silent. */
export function startMusic(src: string, volume: number, delayMs = 0) {
  const c = running();
  if (!c) return;
  if (musicTimer) clearTimeout(musicTimer);
  musicTimer = setTimeout(() => {
    musicTimer = null;
    if (music && music.src !== src) stopMusic(0);
    if (!music) {
      const el = new Audio(src);
      el.loop = true;
      el.preload = 'auto';
      const gain = c.createGain();
      gain.gain.value = 0.0001;
      c.createMediaElementSource(el).connect(gain).connect(c.destination);
      music = { el, gain, src };
    }
    const { el, gain } = music;
    el.play().catch(() => undefined);
    const now = c.currentTime;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(Math.max(0.0001, gain.gain.value), now);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0001, volume), now + 2);
  }, delayMs);
}

/** Fade the music out and pause it. */
export function stopMusic(fadeMs = 1500) {
  if (musicTimer) {
    clearTimeout(musicTimer);
    musicTimer = null;
  }
  const c = audio();
  const m = music;
  if (!c || !m) return;
  const now = c.currentTime;
  m.gain.gain.cancelScheduledValues(now);
  m.gain.gain.setValueAtTime(Math.max(0.0001, m.gain.gain.value), now);
  m.gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.05, fadeMs / 1000));
  setTimeout(() => {
    if (music === m && m.gain.gain.value < 0.01) m.el.pause();
  }, fadeMs + 100);
}

// ─── Synthesized fallback ──────────────────────────────────────────────────────

// Rooms with projector speakers are noisy; the per-sound volumes below are relative
const MASTER_VOLUME = 2;

function tone(freq: number, start: number, duration: number, type: OscillatorType = 'sine', relVolume = 0.18) {
  const volume = Math.min(0.5, relVolume * MASTER_VOLUME);
  const c = running();
  if (!c) return;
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

function sleighBells(start: number, duration: number) {
  for (let t = start; t < start + duration; t += 0.11) {
    const f = 2600 + Math.random() * 900;
    tone(f, t, 0.07, 'sine', 0.06);
    tone(f * 1.5, t + 0.02, 0.05, 'sine', 0.035);
  }
}

const synth = {
  tick: () => tone(880, 0, 0.08, 'square', 0.06),
  timeUp: () => {
    tone(330, 0, 0.25, 'sawtooth', 0.12);
    tone(220, 0.22, 0.4, 'sawtooth', 0.12);
  },
  chime: () => [523, 659, 784].forEach((f, i) => tone(f, i * 0.09, 0.35, 'triangle')),
  whoosh: () => tone(392, 0, 0.3, 'triangle', 0.12),
  podium: () => [392, 523, 659].forEach((f, i) => tone(f, i * 0.12, 0.4, 'triangle')),
  fanfare: () =>
    [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * 0.14, i === 5 ? 0.9 : 0.3, 'triangle', 0.2)),
  blip: () => tone(1175, 0, 0.12, 'sine', 0.08),
  sleighBells: () => sleighBells(0, 1.2),
  // Chorus of "Jingle Bells" (James Lord Pierpont, 1857, public domain) over sleigh bells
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
};

function synthFor(kind: SoundSet['synth'], event: SoundEvent): () => void {
  const xmas = kind === 'christmas';
  switch (event) {
    case 'enabled':
    case 'reveal':
      return synth.chime;
    case 'join':
      return xmas ? synth.sleighBells : synth.blip;
    case 'questionStart':
      return synth.whoosh;
    case 'tick':
      return synth.tick;
    case 'timeUp':
      return synth.timeUp;
    case 'halfway':
    case 'podium':
      return synth.podium;
    case 'winner':
    case 'finale':
      return xmas ? synth.jingle : synth.fanfare;
  }
}
