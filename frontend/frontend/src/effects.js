import confetti from 'canvas-confetti';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const colors = ['#d4213d', '#0f8a5f', '#f5b942', '#ffffff', '#e8423f', '#34d399'];

let emojiShapes = null;

const getEmojiShapes = () => {
  if (emojiShapes) return emojiShapes;
  if (typeof confetti.shapeFromText !== 'function') return null;
  emojiShapes = ['🎁', '❄️', '⭐', '🎄'].map((text) => confetti.shapeFromText({ text, scalar: 2 }));
  return emojiShapes;
};

const spawnRipple = (event) => {
  const target = event.target.closest ? event.target.closest('.btn') : null;
  if (!target || target.disabled || reducedMotion()) return;
  const rect = target.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 2;
  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  ripple.style.width = `${size}px`;
  ripple.style.height = `${size}px`;
  ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
  ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
  target.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove());
};

const trackPointer = (event) => {
  const card = event.target.closest ? event.target.closest('.card') : null;
  if (!card) return;
  const rect = card.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  card.style.setProperty('--mx', `${x}px`);
  card.style.setProperty('--my', `${y}px`);
  if (card.classList.contains('tilt') && !reducedMotion()) {
    card.style.setProperty('--ry', `${(x / rect.width - 0.5) * 9}deg`);
    card.style.setProperty('--rx', `${-(y / rect.height - 0.5) * 9}deg`);
  }
};

const resetTilt = (event) => {
  const card = event.target.closest ? event.target.closest('.tilt') : null;
  if (!card || card.contains(event.relatedTarget)) return;
  card.style.setProperty('--rx', '0deg');
  card.style.setProperty('--ry', '0deg');
};

export const burstConfetti = (origin) => {
  if (reducedMotion()) return;
  const x = origin ? origin.x / window.innerWidth : 0.5;
  const y = origin ? origin.y / window.innerHeight : 0.35;
  const base = { origin: { x, y }, colors, zIndex: 300 };
  confetti({ ...base, particleCount: 70, spread: 85, startVelocity: 42, scalar: 1.1 });
  const shapes = getEmojiShapes();
  if (shapes) {
    confetti({ ...base, particleCount: 16, spread: 120, startVelocity: 30, scalar: 2, gravity: 0.8, shapes });
  }
};

export const celebrate = () => {
  if (reducedMotion()) return;
  const base = { colors, zIndex: 300, particleCount: 60, spread: 70, startVelocity: 55 };
  confetti({ ...base, angle: 60, origin: { x: 0, y: 0.85 } });
  confetti({ ...base, angle: 120, origin: { x: 1, y: 0.85 } });
};

export const initEffects = () => {
  document.addEventListener('pointerdown', spawnRipple);
  document.addEventListener('pointermove', trackPointer, { passive: true });
  document.addEventListener('pointerout', resetTilt);
};
