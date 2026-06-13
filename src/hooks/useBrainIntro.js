import { useEffect } from 'react';
import { animate, utils } from 'animejs';

export function useBrainIntro() {
  useEffect(() => {
    // Set up dash arrays for trace drawing
    const traces = document.querySelectorAll('.oi-trace');
    traces.forEach(t => {
      try {
        const len = t.getTotalLength ? t.getTotalLength() : 200;
        t.style.strokeDasharray = `${len} ${len}`;
        t.style.strokeDashoffset = `${len}`;
      } catch {}
    });

    // Draw traces
    traces.forEach((t, i) => {
      animate(t, {
        strokeDashoffset: [utils.get(t, 'strokeDashoffset'), 0],
        opacity: [0, 0.35],
        ease: 'inOutSine',
        duration: 1100,
        delay: 200 + i * 35,
      });
    });

    // Animate node cores
    document.querySelectorAll('.oi-node-core').forEach((el, i) => {
      animate(el, {
        opacity: [0, 1],
        scale: [0, 1],
        ease: 'outElastic(1, 0.75)',
        duration: 900,
        delay: 700 + i * 110,
      });
    });

    // Animate node rings
    document.querySelectorAll('.oi-node-ring').forEach((el, i) => {
      animate(el, {
        opacity: [0, 0.45],
        scale: [0.5, 1],
        ease: 'outCubic',
        duration: 600,
        delay: 800 + i * 110,
      });
    });

    // Nav & UI fades
    animate('#oi-nav-logo', {
      opacity: [0, 1], translateY: [-10, 0],
      ease: 'outCubic', duration: 700, delay: 1300,
    });
    animate('#oi-nav-hint', {
      opacity: [0, 1],
      ease: 'outCubic', duration: 700, delay: 1600,
    });
    animate('#oi-center-text', {
      opacity: [0, 0.55], translateY: [12, 0],
      ease: 'outCubic', duration: 800, delay: 1500,
    });
    animate('#oi-hint', {
      opacity: [0, 0.38],
      ease: 'outCubic', duration: 700, delay: 2100,
    });

    // Pulse loop
    const pulseTimer = setTimeout(() => {
      const pulses = document.querySelectorAll('.oi-node-pulse');
      pulses.forEach((el, i) => {
        const baseR = parseFloat(el.getAttribute('data-base-r') || 4);
        function doPulse() {
          animate(el, {
            opacity: [0, 0.55, 0],
            r: [baseR, baseR * 3.5, baseR],
            ease: 'outCubic',
            duration: 2800,
            delay: i * 600,
            onComplete: () => setTimeout(doPulse, i * 200 + 500),
          });
        }
        setTimeout(doPulse, i * 400);
      });
    }, 2000);

    // Ambient trace glow
    const interval = setInterval(() => {
      const all = document.querySelectorAll('.oi-trace');
      if (!all.length) return;
      const t = all[Math.floor(Math.random() * all.length)];
      animate(t, {
        opacity: [null, 0.8, 0.18],
        stroke: ['#1A1A1A', '#00A0A0', '#1A1A1A'],
        ease: 'inOutSine',
        duration: 1800,
      });
    }, 950);

    return () => {
      clearTimeout(pulseTimer);
      clearInterval(interval);
    };
  }, []);
}
