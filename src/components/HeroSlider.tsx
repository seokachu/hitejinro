'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { BRANDS } from '@/content/brands';
import { dict, t, type Lang } from '@/lib/i18n';
import { asset, href } from '@/lib/site';
import VideoButton from './VideoButton';

// 결정적(deterministic) 거품 배치 — SSR/CSR 동일
const BUBBLES = Array.from({ length: 16 }, (_, i) => {
  const r = (n: number) => ((Math.sin(i * 97.3 + n * 13.7) + 1) / 2) % 1;
  const f = (v: number) => Math.round(v * 10) / 10; // 서버/브라우저 부동소수 차이로 인한 hydration 불일치 방지
  return { size: f(6 + r(1) * 22), left: f(r(2) * 100), dur: f(9 + r(3) * 10), delay: f(-r(4) * 15) };
});

export default function HeroSlider({ lang }: { lang: Lang }) {
  const d = dict(lang);
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [fade, setFade] = useState(false);
  const [shown, setShown] = useState(0); // 카피는 페이드 후 교체
  const imgRef = useRef<HTMLImageElement>(null);
  const b = BRANDS[i];
  const c = BRANDS[shown];

  const go = (n: number) => {
    setI(n);
    setFade(true);
    setTimeout(() => {
      setShown(n);
      setFade(false);
    }, 200);
    const im = imgRef.current;
    if (im) {
      im.classList.remove('swap');
      void im.offsetWidth;
      im.classList.add('swap');
    }
  };
  const goRef = useRef(go);
  useEffect(() => {
    goRef.current = go;
  });

  useEffect(() => {
    if (!playing) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => goRef.current((i + 1) % BRANDS.length), 5000);
    return () => clearInterval(id);
  }, [playing, i]);

  return (
    <section
      className="hero"
      style={{ background: b.theme.bg, '--hero-a': b.theme.accent, '--hero-b': b.theme.accent2 } as React.CSSProperties}
      aria-roledescription="carousel"
      aria-label={lang === 'ko' ? '대표 브랜드' : 'Featured brands'}
    >
      {BUBBLES.map((x, k) => (
        <i
          key={k}
          className="bubble"
          aria-hidden="true"
          style={{ width: x.size, height: x.size, left: x.left + '%', animationDuration: x.dur + 's', animationDelay: x.delay + 's' }}
        />
      ))}
      <div className="wrap">
        <div className={`copy${fade ? ' fade' : ''}`} aria-live={playing ? 'off' : 'polite'}>
          <p className="eyebrow" style={{ color: c.theme.accent }}>
            {t(c.eyebrow, lang)}
          </p>
          <h1>
            {t(c.headline[0], lang)}
            <br />
            <b>{t(c.headline[1], lang)}</b>
          </h1>
          <p className="lead">{t(c.description, lang)}</p>
          <div className="ctas">
            <Link className="btn btn-primary" href={href(lang, `brands/${c.slug}`)}>
              {d.viewBrand} <span aria-hidden="true">→</span>
            </Link>
            <VideoButton
              className="btn btn-glass"
              title={t(c.cf[0].title, lang)}
              thumb={c.cf[0].thumb}
              youtubeId={c.cf[0].youtubeId}
              closeLabel={d.close}
              pendingLabel={lang === 'ko' ? '실제 광고 영상으로 교체 예정이에요' : 'The actual commercial will be embedded here'}
            >
              ▶ {d.adVideo}
            </VideoButton>
          </div>
          <div className="picker">
            <div className="thumbs" role="tablist" aria-label={lang === 'ko' ? '브랜드 선택' : 'Choose a brand'}>
              {BRANDS.map((x, k) => (
                <button
                  key={x.slug}
                  role="tab"
                  aria-selected={k === i}
                  aria-current={k === i}
                  aria-label={t(x.name, lang)}
                  onClick={() => {
                    go(k);
                  }}
                >
                  <img src={asset(x.thumb)} alt="" />
                </button>
              ))}
            </div>
            <button className="play" aria-label={playing ? d.pause : d.play} onClick={() => setPlaying((p) => !p)}>
              {playing ? '❚❚' : '▶'}
            </button>
          </div>
        </div>
        <div className="visual">
          <div className="orb" style={{ '--orb': b.theme.orb } as React.CSSProperties} />
          <img ref={imgRef} src={asset(b.image)} alt={t(b.name, lang)} />
        </div>
      </div>
      <div className="scroll-cue" aria-hidden="true">
        SCROLL<i></i>
      </div>
    </section>
  );
}
