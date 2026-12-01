'use client';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import Loader from './Loader';
import Booking from './Booking';
import BeforeAfter from './BeforeAfter';
import { Header, Footer, StickyBar } from './Chrome';
import { CLINIC, SERVICES, DOCTORS, PERKS, REVIEWS, PRICE_GROUPS } from './data';
import { days, slotsFor, dayLabel, fmt } from './slots';

const rise = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
};

function useFreeMap() {
  const [map, setMap] = useState({});
  useEffect(() => {
    const ds = days(10);
    const m = {};
    for (const d of DOCTORS) {
      for (const day of ds) {
        const f = slotsFor(day, d.id).find((s) => s.free);
        if (f) { m[d.id] = `${dayLabel(day)}, ${f.t}`; break; }
      }
    }
    setMap(m);
  }, []);
  return map;
}

/* ───────── HERO ───────── */
function Hero({ onBook, onDoctor, free }) {
  const row = [...DOCTORS, ...DOCTORS];
  return (
    <section className="hero" id="top">
      <div className="hero__grain" />
      <div className="hero__copy">
        <motion.div className="hero__eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <span className="hero__badge">★ Народний бренд 2020</span> Вінниця · з {CLINIC.since} року
        </motion.div>
        <h1 className="hero__h1">
          {['Стоматологія', 'з людським'].map((w, i) => (
            <span key={w} className="line"><motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.15 + i * 0.09, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>{w}</motion.span></span>
          ))}
          <span className="line"><motion.span className="accent" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.33, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>обличчям</motion.span></span>
        </h1>
        <motion.p className="hero__sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
          10 лікарів, яким Вінниця довіряє зуби всієї родини. Оберіть свого — і вільну годину — онлайн, без дзвінка.
        </motion.p>
        <motion.div className="hero__ctas" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
          <button className="btn btn--primary btn--lg" onClick={onBook}>Записатися онлайн</button>
          <a className="btn btn--line" href="#services">Ціни на послуги</a>
        </motion.div>
      </div>

      <motion.div className="docrail" initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}>
        <div className="docrail__track">
          {row.map((d, i) => (
            <button key={i} className="dcard" onClick={() => onDoctor(d.id)} aria-label={`Записатися до: ${d.full}`}>
              <img src={d.photo} alt={d.full} loading={i < 6 ? 'eager' : 'lazy'} />
              <span className="dcard__shade" />
              <span className="dcard__info">
                <b>{d.name}</b>
                <small>{d.role}</small>
                {free[d.id] && <span className="dcard__free"><i />{free[d.id]}</span>}
              </span>
            </button>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function Ticker() {
  const items = ['Мінімум 2 плани лікування', 'Ціна — до початку роботи', 'Цифровий рентген PLANMECA', 'Хірургічний кабінет з мікроскопом', 'Стерильні індивідуальні набори', 'Усе під одним дахом'];
  const row = [...items, ...items];
  return (
    <div className="ticker" aria-hidden>
      <div className="ticker__track">{row.map((t, i) => <span key={i}>{t}<i>✦</i></span>)}</div>
    </div>
  );
}

/* ───────── SERVICES BENTO ───────── */
function Services() {
  return (
    <section className="svc" id="services">
      <motion.div className="sec-head" {...rise}>
        <span className="kicker">01 · Послуги</span>
        <h2>Від пломби до <em>нової посмішки</em></h2>
        <p>Ціни «від» — з актуального прайсу. Точну суму лікар назве на консультації, ще до початку лікування.</p>
      </motion.div>
      <div className="bento">
        {SERVICES.map((s, i) => (
          <motion.div key={s.slug} className={`tile tile--${i}`} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ delay: (i % 2) * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            <Link href={`/poslugy/${s.slug}/`} className="tile__link">
              {s.photo ? <img className="tile__img" src={s.photo} alt="" loading="lazy" /> : <span className="tile__pattern" />}
              <span className="tile__shade" />
              <span className="tile__kicker">{s.kicker}</span>
              <span className="tile__body">
                <b className="tile__title">{s.title}</b>
                <span className="tile__price">{s.from ? <><small>від</small> {fmt(s.from)} ₴</> : <small>ціна на консультації</small>}</span>
              </span>
              <span className="tile__arrow">↗</span>
            </Link>
          </motion.div>
        ))}
        <motion.div className="tile tile--consult" {...rise}>
          <Link href="/#book" className="tile__link">
            <span className="tile__kicker">Не знаєте, з чого почати?</span>
            <span className="tile__body">
              <b className="tile__title">Консультація з планом лікування</b>
              <span className="tile__price">500 ₴</span>
            </span>
            <span className="tile__arrow">→</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* ───────── SCROLL STATEMENT ───────── */
function Word({ children, range, progress }) {
  const o = useTransform(progress, range, [0.14, 1]);
  return <motion.span style={{ opacity: o }}>{children} </motion.span>;
}
function Statement() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  const text = 'Ми не беремо інструмент, поки ви не знаєте ціну. І завжди даємо мінімум два плани лікування — щоб вибір був за вами.';
  const words = text.split(' ');
  return (
    <section className="statement" ref={ref}>
      <p>
        {words.map((w, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {w === 'ціну.' || w === 'два' || w === 'плани' ? <em>{w}</em> : w}
          </Word>
        ))}
      </p>
      <span className="statement__sign">— принцип роботи клініки «Діадент»</span>
    </section>
  );
}

/* ───────── WORKS ───────── */
function Works() {
  return (
    <section className="works" id="works">
      <motion.div className="sec-head" {...rise}>
        <span className="kicker kicker--light">02 · Наші роботи</span>
        <h2>До і після. <em>Потягніть повзунок.</em></h2>
        <p>Роботи лікарів «Діадент» — з архіву клініки.</p>
      </motion.div>
      <motion.div {...rise}><BeforeAfter /></motion.div>
    </section>
  );
}

/* ───────── TEAM ───────── */
const FILTERS = [
  ['all', 'Усі'], ['therapy', 'Лікування'], ['prosthetics', 'Протезування'], ['surgery', 'Хірургія'],
  ['ortho', 'Брекети'], ['kids', 'Дітям'], ['hygiene', 'Гігієна'],
];
function Team({ onDoctor, free }) {
  const [f, setF] = useState('all');
  const list = DOCTORS.filter((d) => f === 'all' || d.tags.includes(f) || (f === 'surgery' && d.tags.includes('implant')));
  return (
    <section className="team" id="team">
      <motion.div className="sec-head" {...rise}>
        <span className="kicker">03 · Лікарі</span>
        <h2>Оберіть <em>свого</em> лікаря</h2>
      </motion.div>
      <div className="chips">
        {FILTERS.map(([k, l]) => (
          <button key={k} className={`chipf ${f === k ? 'is-on' : ''}`} onClick={() => setF(k)}>{l}</button>
        ))}
      </div>
      <motion.div className="team__grid" layout>
        <AnimatePresence mode="popLayout">
          {list.map((d) => (
            <motion.article key={d.id} className="tcard" layout initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.35 }}>
              <div className="tcard__ph">
                <img src={d.photo} alt={d.full} loading="lazy" />
                {d.lead && <span className="tcard__lead">Головний лікар</span>}
              </div>
              <div className="tcard__txt">
                <b>{d.full}</b>
                <small>{d.role}</small>
                <p>{d.bio}</p>
              </div>
              <button className="tcard__btn" onClick={() => onDoctor(d.id)}>
                <span>Записатись</span>
                {free[d.id] && <small>{free[d.id]}</small>}
              </button>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

/* ───────── BOOKING ───────── */
function BookingSection({ preset }) {
  return (
    <section className="booksec" id="book">
      <div className="booksec__inner">
        <motion.div className="booksec__copy" {...rise}>
          <span className="kicker kicker--light">04 · Онлайн-запис</span>
          <h2>Запис за 30 секунд — <em>навіть о 23:00</em></h2>
          <ul className="ticks">
            <li>Обираєте лікаря, день і вільну годину</li>
            <li>Бачите орієнтовну ціну ще до візиту</li>
            <li>Отримуєте нагадування — і не забуваєте про прийом</li>
          </ul>
        </motion.div>
        <motion.div className="booksec__widget" {...rise}>
          <Booking preset={preset} />
        </motion.div>
      </div>
    </section>
  );
}

/* ───────── WHY + CLINIC ───────── */
function Why() {
  return (
    <section className="why" id="why">
      <div className="why__photo">
        <motion.img src="/img/facade.jpg" alt="Клініка Діадент, вул. Академіка Янгеля, 65" {...rise} />
        <div className="why__badge">
          <b>14</b><span>років<br />у Вінниці</span>
        </div>
      </div>
      <div>
        <motion.div className="sec-head" {...rise}>
          <span className="kicker">05 · Чому «Діадент»</span>
          <h2>83% пацієнтів приходять <em>за порадою</em> рідних</h2>
        </motion.div>
        <div className="why__list">
          {PERKS.map(([t, d], i) => (
            <motion.div key={t} className="perk" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05, duration: 0.6 }}>
              <span className="perk__n">{String(i + 1).padStart(2, '0')}</span>
              <div><h3>{t}</h3><p>{d}</p></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const a = [...REVIEWS, ...REVIEWS];
  return (
    <section className="rev">
      <motion.div className="rev__head" {...rise}>
        <div className="rev__score"><b>4.8</b><span className="stars">★★★★★</span><small>оцінка в Google Maps</small></div>
        <h2>Що кажуть <em>пацієнти</em></h2>
      </motion.div>
      <div className="rev__rail">
        <div className="rev__track">
          {a.map((r, i) => (
            <blockquote key={i} className="quote">
              <p>«{r.text}»</p>
              <footer><b>{r.name}</b><span>{r.date}</span></footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

function Prices() {
  const [open, setOpen] = useState(0);
  return (
    <section className="plist" id="prices">
      <motion.div className="sec-head" {...rise}>
        <span className="kicker">06 · Прайс</span>
        <h2>Прозоро, <em>без зірочок</em></h2>
      </motion.div>
      <div className="acc">
        {PRICE_GROUPS.map((g, i) => (
          <div key={g.title} className={`acc__item ${open === i ? 'is-open' : ''}`}>
            <button className="acc__head" onClick={() => setOpen(open === i ? -1 : i)}>
              <span>{g.title}</span><small>{g.rows.length} поз.</small><i />
            </button>
            <div className="acc__body"><div>
              {g.rows.map(([n, p]) => <div key={n} className="prow"><span>{n}</span><b>{p} ₴</b></div>)}
              <Link className="prow__more" href={`/poslugy/${g.slug}/`}>Детальніше про послугу →</Link>
            </div></div>
          </div>
        ))}
      </div>
      <p className="plist__note">Ціни станом на 20.10.2026. Точну вартість лікар визначає після огляду й озвучує до початку лікування.</p>
    </section>
  );
}

export default function Page() {
  const [loading, setLoading] = useState(true);
  const [preset, setPreset] = useState(null);
  const free = useFreeMap();
  const done = useCallback(() => setLoading(false), []);

  useEffect(() => {
    try { if (sessionStorage.getItem('dd-loaded')) setLoading(false); sessionStorage.setItem('dd-loaded', '1'); } catch {}
  }, []);

  const goBook = (p) => {
    if (p) setPreset({ ...p, n: Math.random() });
    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {loading && <Loader onDone={done} />}
      <Header onBook={() => goBook()} />
      <main>
        <Hero onBook={() => goBook()} onDoctor={(id) => goBook({ doctor: id })} free={free} />
        <Ticker />
        <Services />
        <Statement />
        <Works />
        <Team onDoctor={(id) => goBook({ doctor: id })} free={free} />
        <BookingSection preset={preset} />
        <Why />
        <Reviews />
        <Prices />
      </main>
      <Footer onBook={() => goBook()} />
      <StickyBar onBook={() => goBook()} />
    </>
  );
}
