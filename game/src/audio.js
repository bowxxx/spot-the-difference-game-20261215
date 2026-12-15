// The Mirror Archive — procedural WebAudio sounds. No audio files:
// every chime, thud and fanfare is synthesised when it is needed.
'use strict';

const Sound = (() => {
  let ctx = null;
  let enabled = true;

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(freq, t0, dur, type, gain, slideTo) {
    const ac = ensure(); if (!ac || !enabled) return;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, ac.currentTime + t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, ac.currentTime + t0 + dur);
    g.gain.setValueAtTime(0.0001, ac.currentTime + t0);
    g.gain.exponentialRampToValueAtTime(gain || 0.16, ac.currentTime + t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + t0 + dur);
    osc.connect(g).connect(ac.destination);
    osc.start(ac.currentTime + t0);
    osc.stop(ac.currentTime + t0 + dur + 0.05);
  }

  return {
    get enabled() { return enabled; },
    toggle() { enabled = !enabled; if (enabled) this.click(); return enabled; },
    unlock() { ensure(); },
    click() { tone(660, 0, 0.07, 'triangle', 0.08); },
    // A found difference: a bright two-note chime that climbs with the streak.
    found(streak) {
      const base = 523.25 * Math.pow(2, Math.min(streak, 8) / 12);
      tone(base, 0, 0.22, 'sine', 0.18);
      tone(base * 1.5, 0.07, 0.3, 'sine', 0.16);
      tone(base * 2, 0.14, 0.34, 'triangle', 0.1);
    },
    // A wrong click: a soft wooden thud, never a harsh buzz.
    wrong() {
      tone(150, 0, 0.18, 'triangle', 0.16, 90);
      tone(82, 0, 0.22, 'sine', 0.14, 60);
    },
    hint() {
      tone(880, 0, 0.16, 'sine', 0.1);
      tone(1174.7, 0.1, 0.22, 'sine', 0.1);
      tone(1568, 0.2, 0.3, 'sine', 0.08);
    },
    roomClear() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.13, 0.42, 'triangle', 0.16));
      tone(1318.5, 0.55, 0.7, 'sine', 0.14);
      tone(261.6, 0, 0.9, 'sine', 0.07);
    },
    archiveRestored() {
      [392, 523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) =>
        tone(f, i * 0.16, 0.6, 'triangle', 0.15));
      tone(1568, 1.0, 1.1, 'sine', 0.13);
      tone(196, 0, 1.8, 'sine', 0.06);
    },
    outOfHearts() {
      tone(392, 0, 0.3, 'triangle', 0.14);
      tone(329.6, 0.22, 0.3, 'triangle', 0.14);
      tone(261.6, 0.44, 0.55, 'triangle', 0.14);
    },
  };
})();
