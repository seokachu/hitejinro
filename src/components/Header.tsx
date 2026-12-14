'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { MENU } from '@/content/menu';
import { dict, t, LANGS, type Lang } from '@/lib/i18n';
import { href } from '@/lib/site';

function swapLang(pathname: string, to: Lang) {
  const parts = pathname.split('/');
  parts[1] = to;
  return parts.join('/') || `/${to}/`;
}

function LangSwitch({ lang, pathname }: { lang: Lang; pathname: string }) {
  return (
    <div className="lang" role="group" aria-label={lang === 'ko' ? '언어 선택' : 'Language'}>
      {LANGS.map((l) => (
        <Link key={l} href={swapLang(pathname, l)} aria-current={l === lang} hrefLang={l} lang={l}>
          {l.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}

export default function Header({ lang }: { lang: Lang }) {
  const d = dict(lang);
  const pathname = usePathname() || `/${lang}/`;
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const lastY = useRef(0);
  const [prevPath, setPrevPath] = useState(pathname);

  // 페이지 이동 시 메뉴 닫기 (렌더 중 상태 보정)
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
    setDrawer(false);
    setHidden(false);
  }

  const active = pathname.split('/')[2] ?? '';

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > lastY.current && y > 200);
      lastY.current = y;
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setDrawer(false);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : '';
  }, [drawer]);

  const openMega = () => {
    clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const closeMega = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  return (
    <>
      <header
        className={`hd${open ? ' open' : ''}${hidden && !open ? ' hide' : ''}`}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
        }}
      >
        <div className="wrap">
          <Link href={href(lang)} className="logo" aria-label={lang === 'ko' ? '하이트진로 홈' : 'HITEJINRO Home'}>
            HITE<span>JINRO</span>
          </Link>
          <nav className="gnb" aria-label={lang === 'ko' ? '주 메뉴' : 'Main menu'} onMouseEnter={openMega} onMouseLeave={closeMega} onFocus={openMega}>
            {MENU.map((m) => (
              <Link key={m.key} href={href(lang, m.path)} className={active === m.key ? 'on' : undefined} aria-current={active === m.key ? 'true' : undefined}>
                {t(m.label, lang)}
              </Link>
            ))}
          </nav>
          <div className="util">
            <Link href={href(lang, 'search')} className="icon-btn sch" aria-label={d.search}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </Link>
            <LangSwitch lang={lang} pathname={pathname} />
            <button className="icon-btn burger" aria-label={d.menuOpen} aria-expanded={drawer} aria-controls="drawer" onClick={() => setDrawer(true)}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
        <div className="mega" onMouseEnter={openMega} onMouseLeave={closeMega}>
          <div className="wrap">
            {MENU.map((m) => (
              <div key={m.key}>
                <h3>{t(m.label, lang)}</h3>
                {m.items.map((it) => (
                  <Link key={it.path} href={href(lang, it.path)} tabIndex={open ? 0 : -1}>
                    {t(it.label, lang)}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      </header>

      <aside id="drawer" className={`drawer${drawer ? ' open' : ''}`} aria-label={lang === 'ko' ? '전체 메뉴' : 'Full menu'} aria-hidden={!drawer} inert={!drawer}>
        <div className="top">
          <Link href={href(lang)} className="logo">
            HITE<span>JINRO</span>
          </Link>
          <button className="icon-btn" aria-label={d.menuClose} onClick={() => setDrawer(false)}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        {MENU.map((m) => (
          <details key={m.key} open={active === m.key}>
            <summary>{t(m.label, lang)}</summary>
            <div>
              {m.items.map((it) => (
                <Link key={it.path} href={href(lang, it.path)} onClick={() => setDrawer(false)}>
                  {t(it.label, lang)}
                </Link>
              ))}
            </div>
          </details>
        ))}
        <LangSwitch lang={lang} pathname={pathname} />
        <div className="util-links">
          <Link href={href(lang, 'search')} onClick={() => setDrawer(false)}>
            {d.search}
          </Link>
          <Link href={href(lang, 'support/inquiry')} onClick={() => setDrawer(false)}>
            {lang === 'ko' ? '1:1 문의' : 'Contact'}
          </Link>
        </div>
      </aside>
    </>
  );
}
