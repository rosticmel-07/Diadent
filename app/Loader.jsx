'use client';
import { useEffect, useState } from 'react';
import { TOOTH_PATH } from './Tooth';

export default function Loader({ onDone }) {
  const [pct, setPct] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = 'hidden';
    const start = performance.now();
    const DUR = 1900;
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / DUR);
      const eased = 1 - Math.pow(1 - p, 3);
      setPct(Math.round(eased * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        setTimeout(() => setLeaving(true), 380);
        setTimeout(() => {
          document.documentElement.style.overflow = '';
          onDone?.();
        }, 1250);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.style.overflow = '';
    };
  }, [onDone]);

  const fillY = 120 - (pct / 100) * 112;

  return (
    <div className={`loader ${leaving ? 'is-leaving' : ''}`} aria-label="Завантаження">
      <div className="loader__stage">
        <svg className="loader__tooth" viewBox="-6 -6 112 132">
          <defs>
            <clipPath id="tclip">
              <path d={TOOTH_PATH} />
            </clipPath>
            <linearGradient id="enamel" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff7ee" />
              <stop offset="0.55" stopColor="#ffd9b0" />
              <stop offset="1" stopColor="#f27a1a" />
            </linearGradient>
            <linearGradient id="glint" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#fff" stopOpacity="0.9" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g clipPath="url(#tclip)">
            <rect x="0" y={fillY} width="100" height="130" fill="url(#enamel)" />
            <path
              className="loader__wave"
              d={`M-20 ${fillY} Q 5 ${fillY - 5} 30 ${fillY} T 80 ${fillY} T 130 ${fillY} V 130 H -20 Z`}
              fill="#ffe8d0"
              opacity="0.55"
            />
            {pct === 100 && <rect className="loader__glint" x="-60" y="0" width="40" height="130" fill="url(#glint)" transform="skewX(-18)" />}
          </g>
          <path className="loader__outline" d={TOOTH_PATH} fill="none" stroke="#f27a1a" strokeWidth="2.4" strokeLinejoin="round" pathLength="1" />
        </svg>
        <div className="loader__meta">
          <span className="loader__pct">{pct}</span>
          <span className="loader__label">{pct < 100 ? 'готуємо вільні години' : 'посмішка готова'}</span>
        </div>
      </div>
      <div className="loader__brand">ДІАДЕНТ · ВІННИЦЯ</div>
    </div>
  );
}
