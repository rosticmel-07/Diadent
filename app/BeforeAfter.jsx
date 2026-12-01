'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WORKS } from './data';

export default function BeforeAfter() {
  const [i, setI] = useState(0);
  const [pos, setPos] = useState(50);
  const [hinted, setHinted] = useState(false);
  const box = useRef(null);
  const drag = useRef(false);
  const w = WORKS[i];

  // одноразова підказка «потягни» при появі в кадрі
  useEffect(() => {
    const el = box.current;
    if (!el || hinted) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      setHinted(true);
      io.disconnect();
      const seq = [50, 22, 78, 50];
      seq.forEach((p, k) => setTimeout(() => setPos(p), 300 + k * 520));
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [hinted]);

  const move = (clientX) => {
    const r = box.current.getBoundingClientRect();
    setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <div className="ba">
      <div
        className={`ba__stage ${drag.current ? 'is-drag' : ''}`}
        ref={box}
        onPointerDown={(e) => { drag.current = true; e.currentTarget.setPointerCapture(e.pointerId); move(e.clientX); }}
        onPointerMove={(e) => drag.current && move(e.clientX)}
        onPointerUp={() => (drag.current = false)}
        onPointerCancel={() => (drag.current = false)}
        style={{ '--pos': `${pos}%` }}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div key={w.id} className="ba__imgs" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
            <img src={`/img/work/${w.id}-b.jpg`} alt={`${w.title} — після`} draggable={false} />
            <img className="ba__before" src={`/img/work/${w.id}-a.jpg`} alt={`${w.title} — до`} draggable={false} />
          </motion.div>
        </AnimatePresence>
        <span className="ba__tag ba__tag--l">До</span>
        <span className="ba__tag ba__tag--r">Після</span>
        <div className="ba__line"><span className="ba__knob">‹ ›</span></div>
      </div>
      <div className="ba__meta">
        <div>
          <b>{w.title}</b>
          <span>{w.note}</span>
        </div>
        <span className="ba__count">{String(i + 1).padStart(2, '0')} / {String(WORKS.length).padStart(2, '0')}</span>
      </div>
      <div className="ba__thumbs">
        {WORKS.map((x, k) => (
          <button key={x.id} className={`ba__thumb ${k === i ? 'is-on' : ''}`} onClick={() => { setI(k); setPos(50); }}>
            <img src={`/img/work/${x.id}-b.jpg`} alt="" />
          </button>
        ))}
      </div>
    </div>
  );
}
