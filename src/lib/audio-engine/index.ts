import type { MorseBeat } from "@/lib/cipher-engine";
import { bass, makeNoise, makeRoom, marimba, piano, puff, rand, reed, vibes, whistle, type Rig } from "./instruments";
import { scenes, type Scene, type SceneId } from "./scenes";

export type { SceneId } from "./scenes";
export type Effect =
  | "paper" | "page" | "stamp" | "click" | "ratchet" | "drawer" | "latch" | "switch" | "thud" | "pin"
  | "ring" | "bark" | "whistle" | "type" | "lamp" | "bell" | "horn" | "scribble";
export type Motif = "clue" | "cipher" | "case" | "unlock" | "egg";

interface Levels { master: number; music: number; ambience: number; effects: number; muted: boolean }

const LOOKAHEAD = 0.7;
const TICK = 220;

class AudioEngine {
  private rig?: Rig;
  private buses?: { master: GainNode; music: GainNode; ambience: GainNode; effects: GainNode; room: ConvolverNode };
  private levels: Levels = { master: 0.7, music: 0.55, ambience: 0.6, effects: 0.8, muted: false };
  private wanted?: SceneId;
  private playing?: { id: SceneId; scene: Scene; music: GainNode; ambience: GainNode; upTo: number };
  private timer?: ReturnType<typeof setInterval>;
  private key?: { osc: OscillatorNode; gain: GainNode };
  private transmission?: { stop: () => void };

  /** Call from a click or key press. Nothing is created, and nothing sounds, before this. */
  unlock() {
    if (typeof window === "undefined") return;
    if (!this.rig) {
      const Ctx = window.AudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      this.rig = { ctx, noise: makeNoise(ctx) };
      const gain = (to: AudioNode) => { const g = ctx.createGain(); g.connect(to); return g; };
      const limiter = ctx.createDynamicsCompressor();
      limiter.threshold.value = -12;
      limiter.ratio.value = 6;
      limiter.connect(ctx.destination);
      const master = gain(limiter);
      const room = ctx.createConvolver();
      room.buffer = makeRoom(ctx);
      const wet = gain(master);
      wet.gain.value = 0.35;
      room.connect(wet);
      this.buses = { master, music: gain(master), ambience: gain(master), effects: gain(master), room };
      this.buses.music.connect(room);
      this.buses.effects.connect(room);
      this.applyLevels(0);
      document.addEventListener("visibilitychange", this.onVisibility);
    }
    if (this.rig.ctx.state === "suspended" && !document.hidden) void this.rig.ctx.resume();
    if (this.wanted && this.playing?.id !== this.wanted) this.startScene(this.wanted);
  }

  get running() {
    return Boolean(this.rig);
  }

  setLevels(levels: Levels) {
    this.levels = levels;
    this.applyLevels(0.08);
  }

  private applyLevels(glide: number) {
    if (!this.rig || !this.buses) return;
    const t = this.rig.ctx.currentTime;
    const { master, music, ambience, effects, muted } = this.levels;
    const to = (g: GainNode, v: number) => g.gain.setTargetAtTime(v, t, Math.max(0.001, glide));
    to(this.buses.master, muted ? 0 : master);
    to(this.buses.music, music);
    to(this.buses.ambience, ambience);
    to(this.buses.effects, effects);
    // A silent engine should not cost anything.
    if (muted || master === 0) this.halt();
    else if (this.playing && !document.hidden) this.run();
  }

  setScene(id: SceneId | undefined) {
    this.wanted = id;
    if (!this.rig) return;
    if (!id) this.fadeOut();
    else if (this.playing?.id !== id) this.startScene(id);
  }

  private startScene(id: SceneId) {
    if (!this.rig || !this.buses) return;
    this.fadeOut();
    const { ctx } = this.rig;
    const t = ctx.currentTime;
    const layer = (bus: AudioNode) => {
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(1, t + 2.2);
      g.connect(bus);
      return g;
    };
    const music = layer(this.buses.music);
    const ambience = layer(this.buses.ambience);
    this.playing = { id, music, ambience, upTo: t, scene: scenes[id](this.rig, music, ambience, t + 0.3) };
    if (!this.levels.muted && !document.hidden) this.run();
  }

  private fadeOut() {
    const old = this.playing;
    if (!old || !this.rig) return;
    this.playing = undefined;
    const t = this.rig.ctx.currentTime;
    [old.music, old.ambience].forEach((g) => {
      g.gain.cancelScheduledValues(t);
      g.gain.setValueAtTime(g.gain.value, t);
      g.gain.linearRampToValueAtTime(0.0001, t + 1.1);
    });
    setTimeout(() => {
      old.scene.stop();
      old.music.disconnect();
      old.ambience.disconnect();
    }, 1300);
  }

  private tick = () => {
    if (!this.playing || !this.rig) return;
    const to = this.rig.ctx.currentTime + LOOKAHEAD;
    this.playing.scene.schedule(this.playing.upTo, to);
    this.playing.upTo = to;
  };

  private run() {
    if (this.rig?.ctx.state === "suspended") void this.rig.ctx.resume();
    if (this.timer) return;
    this.tick();
    this.timer = setInterval(this.tick, TICK);
  }

  private halt() {
    clearInterval(this.timer);
    this.timer = undefined;
    if (this.rig?.ctx.state === "running") void this.rig.ctx.suspend();
  }

  private onVisibility = () => {
    if (document.hidden) this.halt();
    else if (!this.levels.muted && this.levels.master > 0) this.run();
  };

  /** The effects bus, ready to use, or nothing if sound is off or not yet unlocked. */
  private fx(): { rig: Rig; out: GainNode; t: number } | undefined {
    if (!this.rig || !this.buses || this.levels.muted || this.levels.master === 0) return;
    return { rig: this.rig, out: this.buses.effects, t: this.rig.ctx.currentTime + 0.01 };
  }

  effect(name: Effect) {
    const fx = this.fx();
    if (!fx) return;
    const { rig, out, t } = fx;
    const n = (at: number, o: Parameters<typeof puff>[3]) => puff(rig, out, t + at, o);
    switch (name) {
      case "paper": n(0, { freq: 3200, q: 0.6, gain: 0.14, attack: 0.03, decay: 0.16, sweep: 1500 }); n(0.09, { freq: 4600, gain: 0.07, decay: 0.09 }); break;
      case "page": n(0, { freq: 1400, q: 0.5, gain: 0.13, attack: 0.12, decay: 0.2, sweep: 4200 }); n(0.3, { freq: 900, gain: 0.1, decay: 0.06 }); break;
      case "stamp": n(0, { freq: 120, q: 1, gain: 0.7, decay: 0.12, type: "lowpass" }); n(0.004, { freq: 1800, gain: 0.14, decay: 0.04 }); break;
      case "click": n(0, { freq: 2300, q: 3, gain: 0.16, decay: 0.03 }); break;
      case "ratchet": n(0, { freq: rand(1500, 1900), q: 5, gain: 0.2, decay: 0.022 }); break;
      case "drawer": n(0, { freq: 420, q: 0.8, gain: 0.26, attack: 0.16, decay: 0.12, sweep: 900 }); n(0.3, { freq: 170, gain: 0.5, decay: 0.09 }); break;
      case "latch": n(0, { freq: 1500, q: 4, gain: 0.3, decay: 0.03 }); n(0.19, { freq: 1150, q: 4, gain: 0.3, decay: 0.03 }); break;
      case "switch": n(0, { freq: 900, q: 2, gain: 0.3, decay: 0.035 }); break;
      case "thud": n(0, { freq: 150, gain: 0.55, decay: 0.14, type: "lowpass" }); break;
      case "pin": n(0, { freq: 2900, q: 2, gain: 0.12, decay: 0.02 }); n(0.02, { freq: 260, gain: 0.26, decay: 0.05 }); break;
      case "type": n(0, { freq: rand(1700, 2300), q: 1.6, gain: 0.16, decay: 0.03 }); n(0.01, { freq: 380, gain: 0.14, decay: 0.03 }); break;
      case "lamp": n(0, { freq: 1300, q: 3, gain: 0.2, decay: 0.03 }); vibes(rig, out, t + 0.02, 88, 0.12, 0.5); break;
      case "scribble": [0, 0.08, 0.15, 0.25, 0.32].forEach((d) => n(d, { freq: rand(3000, 5200), q: 1.4, gain: 0.06, attack: 0.02, decay: 0.05 })); break;
      case "ring":
        for (let i = 0; i < 16; i++) { vibes(rig, out, t + i * 0.05, i % 2 ? 86 : 90, 0.2, 0.16); if (i > 7) vibes(rig, out, t + 0.6 + i * 0.05, i % 2 ? 86 : 90, 0.2, 0.16); }
        break;
      case "bark": [0, 0.2].slice(0, Math.random() < 0.5 ? 1 : 2).forEach((d) => {
        const o = rig.ctx.createOscillator();
        const f = rig.ctx.createBiquadFilter();
        const g = rig.ctx.createGain();
        o.type = "sawtooth";
        o.frequency.setValueAtTime(330, t + d);
        o.frequency.exponentialRampToValueAtTime(620, t + d + 0.03);
        o.frequency.exponentialRampToValueAtTime(240, t + d + 0.12);
        f.type = "bandpass"; f.frequency.value = 950; f.Q.value = 1.2;
        g.gain.setValueAtTime(0.0001, t + d);
        g.gain.linearRampToValueAtTime(0.32, t + d + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.14);
        o.connect(f); f.connect(g); g.connect(out);
        o.start(t + d); o.stop(t + d + 0.16);
        n(d, { freq: 1100, gain: 0.06, decay: 0.09 });
      }); break;
      case "whistle": whistle(rig, out, t, 0.9, 1.6); break;
      case "bell": vibes(rig, out, t, 84, 0.5, 1.6); break;
      case "horn": reed(rig, out, t, 57, 0.5, 0.35, 1600); reed(rig, out, t + 0.38, 64, 0.5, 0.8, 1600); break;
    }
  }

  motif(name: Motif) {
    const fx = this.fx();
    if (!fx) return;
    const { rig, out, t } = fx;
    const play = (notes: [number, number, number?][], voice: typeof vibes | typeof piano = vibes) =>
      notes.forEach(([at, midi, vel = 0.5]) => voice(rig, out, t + at + rand(0, 0.012), midi, vel, 1.5));
    switch (name) {
      case "clue": play([[0, 74], [0.11, 79], [0.27, 78]]); bass(rig, out, t + 0.27, 43, 0.5, 0.8); break;
      case "cipher": play([[0, 69], [0.12, 72], [0.24, 76], [0.36, 74], [0.6, 81]]); [0, 0.24, 0.6].forEach((d, i) => marimba(rig, out, t + d, 57 + i * 3, 0.4)); break;
      case "case":
        play([[0, 65], [0.2, 69], [0.4, 72], [0.6, 70], [0.9, 74], [1.1, 72], [1.45, 76], [1.75, 77]], piano);
        [[0, 41], [0.6, 46], [1.1, 36], [1.75, 41]].forEach(([d, m]) => bass(rig, out, t + d, m, 0.7, 0.9));
        [57, 60, 65, 69].forEach((m, i) => piano(rig, out, t + 1.75 + i * 0.03, m, 0.4, 2.8));
        break;
      case "unlock": [62, 66, 69, 73, 76, 81].forEach((m, i) => vibes(rig, out, t + i * 0.09, m, 0.42, 2)); reed(rig, out, t + 0.1, 50, 0.4, 1.4); break;
      case "egg": play([[0, 72], [0.1, 73], [0.2, 72], [0.42, 66], [0.62, 79]]); break;
    }
  }

  /* ---------- telegraphy ---------- */

  /** Sends timed Morse. The visual callback runs whether or not the sound can. */
  sendMorse(beats: MorseBeat[], dot: number, onLetter: (letter: number, on: boolean) => void, onEnd: () => void) {
    this.stopMorse();
    this.unlock();
    const timers: ReturnType<typeof setTimeout>[] = [];
    const fx = this.fx();
    let gain: GainNode | undefined;
    let osc: OscillatorNode | undefined;
    if (fx) {
      gain = fx.rig.ctx.createGain();
      gain.gain.value = 0;
      gain.connect(fx.out);
      osc = fx.rig.ctx.createOscillator();
      osc.frequency.value = 620;
      osc.connect(gain);
      osc.start();
    }
    let at = 0.12;
    beats.forEach((b) => {
      const len = b.units * dot;
      if (b.on && gain && fx) {
        gain.gain.setTargetAtTime(0.16, fx.t + at, 0.004);
        gain.gain.setTargetAtTime(0, fx.t + at + len, 0.004);
      }
      timers.push(setTimeout(() => onLetter(b.letter, b.on), at * 1000));
      at += len;
    });
    const stop = () => {
      timers.forEach(clearTimeout);
      osc?.stop();
      gain?.disconnect();
      this.transmission = undefined;
    };
    timers.push(setTimeout(() => { stop(); onEnd(); }, at * 1000 + 160));
    this.transmission = { stop };
  }

  stopMorse() {
    this.transmission?.stop();
  }

  keyDown(freq = 700) {
    this.unlock();
    const fx = this.fx();
    if (!fx || this.key) return;
    const gain = fx.rig.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, fx.t);
    gain.gain.linearRampToValueAtTime(0.16, fx.t + 0.006);
    gain.connect(fx.out);
    const osc = fx.rig.ctx.createOscillator();
    osc.frequency.value = freq;
    osc.connect(gain);
    osc.start();
    this.key = { osc, gain };
  }

  keyUp() {
    if (!this.key || !this.rig) return;
    const { osc, gain } = this.key;
    const t = this.rig.ctx.currentTime;
    gain.gain.setTargetAtTime(0, t, 0.006);
    osc.stop(t + 0.06);
    this.key = undefined;
  }

  /** A short two-note chord in the ratio a:b, so a figure can also be heard. */
  interval(a: number, b: number) {
    const fx = this.fx();
    if (!fx) return;
    const base = 57;
    const step = 12 * Math.log2(b / a);
    vibes(fx.rig, fx.out, fx.t, base, 0.4, 1.8);
    vibes(fx.rig, fx.out, fx.t, base + step, 0.36, 1.8);
  }
}

export const audio = new AudioEngine();
