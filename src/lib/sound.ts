import { Howl, Howler } from 'howler';

type SoundName = 'shuffle' | 'flip' | 'reveal';

let sounds: Record<SoundName, Howl> | null = null;
let audioContextResumed = false;

/** Generate a sparkly reveal chime (no file needed) */
function createRevealSound(): string {
  const sr = 44100;
  const duration = 0.8;
  const len = Math.floor(sr * duration);
  const samples = new Float32Array(len);

  const freqs = [880, 1109, 1318, 1760]; // A major chord
  for (let i = 0; i < len; i++) {
    const t = i / sr;
    const envelope = Math.exp(-t * 4) * 0.2;
    let val = 0;
    for (let f = 0; f < freqs.length; f++) {
      const detune = 1 + Math.sin(t * 3 + f) * 0.002;
      const delay = f * 0.03;
      if (t > delay) {
        const ft = t - delay;
        val += Math.sin(2 * Math.PI * freqs[f] * detune * ft) * Math.exp(-ft * (3 + f));
      }
    }
    const sparkle = (Math.random() * 2 - 1) * Math.exp(-t * 10) * 0.05;
    samples[i] = val * envelope + sparkle;
  }

  const numSamples = samples.length;
  const buffer = new ArrayBuffer(44 + numSamples * 2);
  const view = new DataView(buffer);
  const writeString = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  };
  writeString(0, 'RIFF');
  view.setUint32(4, 36 + numSamples * 2, true);
  writeString(8, 'WAVE');
  writeString(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sr, true);
  view.setUint32(28, sr * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeString(36, 'data');
  view.setUint32(40, numSamples * 2, true);
  for (let i = 0; i < numSamples; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(44 + i * 2, Math.round(clamped * 32767), true);
  }
  const blob = new Blob([buffer], { type: 'audio/wav' });
  return URL.createObjectURL(blob);
}

function initSounds(): Record<SoundName, Howl> {
  const revealUrl = createRevealSound();

  return {
    shuffle: new Howl({
      src: ['/audio/shuffle.mp3'],
      volume: 0.6,
      // Trim to 1.5s using a sprite
      sprite: { main: [0, 1500] },
    }),
    flip: new Howl({
      src: ['/audio/flipcard.mp3'],
      volume: 0.5,
    }),
    reveal: new Howl({
      src: [revealUrl],
      format: ['wav'],
      volume: 0.5,
    }),
  };
}

export function playSound(name: SoundName) {
  if (typeof window === 'undefined') return;

  if (!sounds) {
    sounds = initSounds();
  }

  if (name === 'shuffle') {
    sounds.shuffle.play('main');
  } else {
    sounds[name].play();
  }
}

export function setMuted(muted: boolean) {
  if (typeof window === 'undefined') return;
  Howler.mute(muted);
}

export function setVolume(volume: number) {
  if (typeof window === 'undefined') return;
  Howler.volume(volume);
}

export function resumeAudioContext() {
  if (audioContextResumed) return;
  audioContextResumed = true;

  if (Howler.ctx && Howler.ctx.state === 'suspended') {
    Howler.ctx.resume();
  }
}
