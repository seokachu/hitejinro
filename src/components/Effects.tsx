'use client';

import { useEffect, useState } from 'react';

/** .reveal / .year 요소가 화면에 들어오면 .in 추가 (동적으로 추가된 요소 포함) */
export function Reveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    const scan = () => {
      document.querySelectorAll<HTMLElement>('.reveal:not([data-rv]),.year:not([data-rv])').forEach((el, i) => {
        el.dataset.rv = '1';
        el.style.transitionDelay = (i % 4) * 80 + 'ms';
        io.observe(el);
      });
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, []);
  return null;
}

export function TopButton({ label }: { label: string }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const f = () => setOn(window.scrollY > 600);
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  return (
    <button className={`topbtn${on ? ' on' : ''}`} aria-label={label} tabIndex={on ? 0 : -1} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}

const EVT = 'hj-toast';
export function toast(message: string) {
  window.dispatchEvent(new CustomEvent(EVT, { detail: message }));
}

export function Toast() {
  const [msg, setMsg] = useState('');
  const [on, setOn] = useState(false);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const f = (e: Event) => {
      setMsg((e as CustomEvent<string>).detail);
      setOn(true);
      clearTimeout(timer);
      timer = setTimeout(() => setOn(false), 2200);
    };
    window.addEventListener(EVT, f);
    return () => {
      window.removeEventListener(EVT, f);
      clearTimeout(timer);
    };
  }, []);
  return (
    <div className={`toast${on ? ' on' : ''}`} role="status" aria-live="polite">
      {msg}
    </div>
  );
}
