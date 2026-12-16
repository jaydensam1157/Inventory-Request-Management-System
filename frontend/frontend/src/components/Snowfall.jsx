import { useEffect, useRef } from 'react';

const Snowfall = () => {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const flakes = [];
    let width = 0;
    let height = 0;
    let wind = 0;
    let targetWind = 0;
    let frame = 0;

    const makeFlake = (anywhere) => ({
      x: Math.random() * width,
      y: anywhere ? Math.random() * height : -12,
      r: 1 + Math.random() * 3.2,
      speed: 0.5 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
      sway: 0.3 + Math.random() * 0.9,
      glyph: Math.random() < 0.12,
    });

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.min(Math.floor(width / 9), 150);
      while (flakes.length < target) flakes.push(makeFlake(true));
      flakes.length = target;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const dark = document.documentElement.getAttribute('data-theme') === 'dark';
      ctx.fillStyle = dark ? 'rgba(255, 255, 255, 0.9)' : 'rgba(120, 170, 215, 0.85)';
      wind += (targetWind - wind) * 0.03;
      flakes.forEach((flake) => {
        flake.phase += 0.015;
        flake.y += flake.speed;
        flake.x += Math.sin(flake.phase) * flake.sway + wind;
        if (flake.y > height + 12) Object.assign(flake, makeFlake(false));
        if (flake.x > width + 12) flake.x = -12;
        else if (flake.x < -12) flake.x = width + 12;
        if (flake.glyph) {
          ctx.font = `${flake.r * 5}px serif`;
          ctx.fillText('❄', flake.x, flake.y);
        } else {
          ctx.beginPath();
          ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      frame = requestAnimationFrame(draw);
    };

    const onMove = (event) => {
      targetWind = (event.clientX / width - 0.5) * 3;
    };

    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return <canvas ref={ref} className="snowfall" aria-hidden="true" />;
};

export default Snowfall;
