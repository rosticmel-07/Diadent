'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { CLINIC, SERVICES } from './data';

export function goBook() {
  const el = document.getElementById('book');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  else window.location.href = '/#book';
}

export function Header({ onBook = goBook }) {
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  useEffect(() => { document.documentElement.style.overflow = menu ? 'hidden' : ''; }, [menu]);
  return (
    <>
      <header className={`hdr ${solid || menu ? 'is-solid' : ''}`}>
        <Link href="/" className="hdr__logo" aria-label="Діадент"><img src="/img/logo.png" alt="Діадент — стоматологічна клініка" /></Link>
        <nav className="hdr__nav">
          <Link href="/#services">Послуги</Link>
          <Link href="/#works">Роботи</Link>
          <Link href="/#team">Лікарі</Link>
          <Link href="/#contacts">Контакти</Link>
        </nav>
        <div className="hdr__right">
          <button className="btn btn--primary btn--sm" onClick={() => { setMenu(false); onBook(); }}>Записатись</button>
          <button className={`burger ${menu ? 'is-on' : ''}`} onClick={() => setMenu(!menu)} aria-label="Меню"><i /><i /></button>
        </div>
      </header>
      <div className={`menu ${menu ? 'is-on' : ''}`} onClick={() => setMenu(false)}>
        <div className="menu__inner">
          <small>Послуги</small>
          {SERVICES.map((s, i) => (
            <Link key={s.slug} href={`/poslugy/${s.slug}/`} style={{ transitionDelay: `${menu ? 60 + i * 30 : 0}ms` }}>{s.title}</Link>
          ))}
          <div className="menu__row">
            <Link href="/#works">Роботи</Link>
            <Link href="/#team">Лікарі</Link>
            <Link href="/#contacts">Контакти</Link>
          </div>
          <a className="menu__phone" href={CLINIC.phoneHref}>{CLINIC.phones[0]}</a>
        </div>
      </div>
    </>
  );
}

export function Footer({ onBook = goBook }) {
  return (
    <footer className="foot" id="contacts">
      <div className="foot__cta">
        <h2>Ваша посмішка — <em>за кілька дотиків</em></h2>
        <button className="btn btn--primary btn--lg" onClick={onBook}>Обрати лікаря і час</button>
      </div>
      <div className="foot__grid">
        <div>
          <small>Адреса</small>
          <a href="https://maps.google.com/?q=Діадент+Вінниця+Академіка+Янгеля+65" target="_blank" rel="noreferrer">{CLINIC.address} ↗</a>
        </div>
        <div>
          <small>Телефони</small>
          {CLINIC.phones.map((p) => <a key={p} href={`tel:${p.replace(/[^\d+]/g, '')}`}>{p}</a>)}
        </div>
        <div>
          <small>Графік</small>
          {CLINIC.hours.map(([d, h]) => <span key={d}>{d}: {h}</span>)}
        </div>
        <div>
          <small>Послуги</small>
          <div className="foot__svc">{SERVICES.map((s) => <Link key={s.slug} href={`/poslugy/${s.slug}/`}>{s.title}</Link>)}</div>
        </div>
      </div>
      <div className="foot__legal">
        <span>Діадент © 2012–2026 · {CLINIC.license}</span>
        <span>Самолікування може бути шкідливим для вашого здоров’я</span>
      </div>
      <div className="foot__concept">Концепт нового сайту для клініки «Діадент» · Bridge Agency</div>
    </footer>
  );
}

export function StickyBar({ onBook = goBook, label = 'Записатись онлайн' }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => {
      const b = document.getElementById('book')?.getBoundingClientRect();
      const inBook = b && b.top < window.innerHeight * 0.7 && b.bottom > window.innerHeight * 0.3;
      setShow(window.scrollY > window.innerHeight * 0.6 && !inBook);
    };
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  return (
    <div className={`sticky ${show ? 'is-on' : ''}`}>
      <a className="sticky__call" href={CLINIC.phoneHref} aria-label="Подзвонити">
        <svg viewBox="0 0 24 24" width="20" height="20"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" fill="currentColor" /></svg>
      </a>
      <button className="sticky__book" onClick={onBook}>{label}</button>
    </div>
  );
}
