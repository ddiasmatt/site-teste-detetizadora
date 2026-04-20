import gsap from 'gsap';
import type { CSSProperties } from 'react';
import { useGSAP } from '../../hooks/useGSAP';

const ORBS: CSSProperties[] = [
  {
    width: 520,
    height: 520,
    background: 'var(--accent)',
    top: '-12%',
    left: '-10%',
  },
  {
    width: 420,
    height: 420,
    background: 'var(--accent-soft)',
    top: '35%',
    right: '-12%',
    opacity: 0.6,
  },
  {
    width: 360,
    height: 360,
    background: 'var(--accent)',
    bottom: '-8%',
    left: '22%',
    opacity: 0.14,
  },
];

const PARALLAX_FACTOR_Y = 100;
const PARALLAX_OFFSET_X = 30;

export function GlowOrbs() {
  const ref = useGSAP<HTMLDivElement>((el) => {
    const orbs = el.querySelectorAll<HTMLDivElement>('.glow-orb');
    orbs.forEach((orb, i) => {
      gsap.to(orb, {
        y: (i + 1) * -PARALLAX_FACTOR_Y,
        x: i % 2 === 0 ? PARALLAX_OFFSET_X : -PARALLAX_OFFSET_X,
        ease: 'none',
        scrollTrigger: {
          trigger: 'body',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
        },
      });
    });
  });

  return (
    <div
      ref={ref}
      aria-hidden
      className="fixed inset-0 pointer-events-none z-0"
    >
      {ORBS.map((style, i) => (
        <div key={i} className="glow-orb" style={style} />
      ))}
    </div>
  );
}
