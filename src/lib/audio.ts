/**
 * Tiny synthesized sound engine (no audio files). Nothing plays until
 * enable() is called from a user gesture.
 */
let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let ambient: { src: AudioBufferSourceNode; gain: GainNode } | null = null;

function noiseBuffer(c: AudioContext, seconds: number) {
  const buf = c.createBuffer(1, c.sampleRate * seconds, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return buf;
}

export function enableAudio() {
  if (!ctx) {
    ctx = new AudioContext();
    master = ctx.createGain();
    master.gain.value = 0.8;
    master.connect(ctx.destination);
  }
  void ctx.resume();
}

export function disableAudio() {
  stopAmbient();
  void ctx?.suspend();
}

/** Soft rain: looped, low-passed noise. */
export function startAmbient(volume: number) {
  if (!ctx || !master) return;
  if (ambient) return setAmbientVolume(volume);
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer(ctx, 2);
  src.loop = true;
  const lp = ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 900;
  const gain = ctx.createGain();
  gain.gain.value = 0;
  gain.gain.linearRampToValueAtTime(volume * 0.12, ctx.currentTime + 1.5);
  src.connect(lp).connect(gain).connect(master);
  src.start();
  ambient = { src, gain };
}

export function setAmbientVolume(volume: number) {
  if (ctx && ambient) ambient.gain.gain.linearRampToValueAtTime(volume * 0.12, ctx.currentTime + 0.2);
}

export function stopAmbient() {
  if (!ctx || !ambient) return;
  const a = ambient;
  ambient = null;
  a.gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.4);
  setTimeout(() => a.src.stop(), 450);
}

/** Low wooden creak for the door. */
export function playDoor() {
  if (!ctx || !master || ctx.state !== "running") return;
  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(90, t);
  osc.frequency.linearRampToValueAtTime(140, t + 0.5);
  osc.frequency.linearRampToValueAtTime(70, t + 1.1);
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = 420;
  bp.Q.value = 6;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(0.05, t + 0.15);
  g.gain.linearRampToValueAtTime(0, t + 1.2);
  osc.connect(bp).connect(g).connect(master);
  osc.start(t);
  osc.stop(t + 1.25);
}

/** Short soft key click. */
export function playKey() {
  if (!ctx || !master || ctx.state !== "running") return;
  const t = ctx.currentTime;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer(ctx, 0.03);
  const hp = ctx.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 2000;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.06, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.03);
  src.connect(hp).connect(g).connect(master);
  src.start(t);
}
