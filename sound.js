/* Tiny Web Audio sound kit. No audio files: everything is synthesised.
   Off by default; browsers only allow audio after a click anyway. */
window.SFX = (() => {
  let ctx = null, master = null, on = false;
  let drone = null, noiseBuf = null;
  // C major pentatonic across two octaves: any order of notes sounds pleasant
  const SCALE = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0];

  function init() {
    if (ctx) return;
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    const comp = ctx.createDynamicsCompressor();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(comp).connect(ctx.destination);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    startDrone();
  }

  function env(g, t, a, peak, dec) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec);
  }

  /* soft night pad under everything; its filter opens while the ring spins */
  function startDrone() {
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 260;
    lp.Q.value = 0.7;
    const g = ctx.createGain();
    g.gain.value = 0.05;
    [65.41, 98.0, 130.81 * 1.003].forEach((f, i) => {
      const o = ctx.createOscillator();
      o.type = i === 2 ? "triangle" : "sawtooth";
      o.frequency.value = f;
      o.detune.value = (i - 1) * 6;
      o.connect(lp);
      o.start();
    });
    // slow breathing
    const lfo = ctx.createOscillator(), lg = ctx.createGain();
    lfo.frequency.value = 0.07;
    lg.gain.value = 70;
    lfo.connect(lg).connect(lp.frequency);
    lfo.start();
    lp.connect(g).connect(master);
    drone = { lp, g };
  }

  return {
    get on() { return on; },
    set(v) {
      on = v;
      if (v) init();
      if (!ctx) return;
      if (ctx.state === "suspended") ctx.resume();
      const t = ctx.currentTime;
      master.gain.cancelScheduledValues(t);
      master.gain.setValueAtTime(master.gain.value, t);
      master.gain.linearRampToValueAtTime(v ? 0.9 : 0, t + (v ? 0.8 : 0.25));
    },

    /* music-box note as each photo reaches the front */
    note(i) {
      if (!on) return;
      const t = ctx.currentTime, f = SCALE[i % SCALE.length];
      [[1, 0.16, 0.9], [4, 0.035, 0.25], [2.76, 0.02, 0.4]].forEach(([m, pk, dec]) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = "sine";
        o.frequency.value = f * m;
        env(g, t, 0.004, pk, dec);
        o.connect(g).connect(master);
        o.start(t);
        o.stop(t + dec + 0.05);
      });
    },

    /* how fast the ring is turning, 0..1 */
    spin(v) {
      if (!on || !drone) return;
      drone.lp.frequency.setTargetAtTime(260 + v * 1400, ctx.currentTime, 0.25);
    },

    /* camera shutter: two filtered noise clicks and a low thump */
    shutter() {
      if (!on) return;
      const t = ctx.currentTime;
      [0, 0.075].forEach((dt, k) => {
        const s = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), g = ctx.createGain();
        s.buffer = noiseBuf;
        bp.type = "bandpass";
        bp.frequency.value = k ? 2600 : 3800;
        bp.Q.value = 1.2;
        env(g, t + dt, 0.002, 0.5, 0.05);
        s.connect(bp).connect(g).connect(master);
        s.start(t + dt);
        s.stop(t + dt + 0.1);
      });
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.setValueAtTime(140, t);
      o.frequency.exponentialRampToValueAtTime(50, t + 0.08);
      env(g, t, 0.002, 0.3, 0.09);
      o.connect(g).connect(master);
      o.start(t);
      o.stop(t + 0.12);
    },

    /* reverse swoosh when the photo closes */
    swoosh() {
      if (!on) return;
      const t = ctx.currentTime;
      const s = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), g = ctx.createGain();
      s.buffer = noiseBuf;
      bp.type = "bandpass";
      bp.Q.value = 2;
      bp.frequency.setValueAtTime(600, t);
      bp.frequency.exponentialRampToValueAtTime(3000, t + 0.25);
      env(g, t, 0.12, 0.18, 0.15);
      s.connect(bp).connect(g).connect(master);
      s.start(t);
      s.stop(t + 0.32);
    },

    /* tiny tick for hovering links */
    tick(high) {
      if (!on) return;
      const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "triangle";
      o.frequency.value = high ? 1760 : 1320;
      env(g, t, 0.002, 0.05, 0.05);
      o.connect(g).connect(master);
      o.start(t);
      o.stop(t + 0.07);
    },

    /* two rising notes: email copied, sound switched on */
    chime() {
      if (!on) return;
      [0, 0.09].forEach((dt, k) => {
        const t = ctx.currentTime + dt, o = ctx.createOscillator(), g = ctx.createGain();
        o.type = "sine";
        o.frequency.value = k ? 1046.5 : 783.99;
        env(g, t, 0.005, 0.12, 0.5);
        o.connect(g).connect(master);
        o.start(t);
        o.stop(t + 0.6);
      });
    }
  };
})();
