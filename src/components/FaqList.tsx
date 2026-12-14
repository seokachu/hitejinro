'use client';

import { useId, useState } from 'react';
import type { Faq, FaqCat } from '@/content/faq';
import { dict, t, type Lang } from '@/lib/i18n';

export default function FaqList({ lang, items, cats }: { lang: Lang; items: Faq[]; cats: FaqCat[] }) {
  const d = dict(lang);
  const uid = useId();
  const [cat, setCat] = useState('all');
  const [q, setQ] = useState('');
  const [open, setOpen] = useState<number | null>(0);
  const query = q.trim().toLowerCase();
  const list = items.filter((f) => (cat === 'all' || f.cat === cat) && (t(f.q, lang) + t(f.a, lang)).toLowerCase().includes(query));

  return (
    <>
      <div className="faq-top">
        <div className="search" role="search">
          <label className="sr" htmlFor={uid + 'q'}>
            FAQ {d.search}
          </label>
          <input
            id={uid + 'q'}
            className="inp"
            type="search"
            placeholder={lang === 'ko' ? '궁금한 내용을 검색해보세요' : 'Search questions'}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setOpen(null);
            }}
          />
        </div>
        <div className="pills" role="group" aria-label={lang === 'ko' ? '카테고리' : 'Categories'}>
          {cats.map((c) => (
            <button
              key={c.key}
              aria-pressed={cat === c.key}
              onClick={() => {
                setCat(c.key);
                setOpen(null);
              }}
            >
              {t(c.label, lang)}
            </button>
          ))}
        </div>
      </div>
      <p className="sr" role="status">
        {list.length}
      </p>
      {list.length ? (
        <div className="acc">
          {list.map((f, i) => {
            const isOpen = open === i;
            return (
              <div className="item" key={t(f.q, 'ko')}>
                <h3>
                  <button className="q" aria-expanded={isOpen} aria-controls={`${uid}a${i}`} id={`${uid}q${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                    <i aria-hidden="true">Q</i>
                    <span>{t(f.q, lang)}</span>
                    <span className="chev" aria-hidden="true">
                      ⌄
                    </span>
                  </button>
                </h3>
                <div className="a" id={`${uid}a${i}`} role="region" aria-labelledby={`${uid}q${i}`} hidden={!isOpen}>
                  <i aria-hidden="true">A</i>
                  <div>{t(f.a, lang)}</div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="empty">{d.noResult}</p>
      )}
    </>
  );
}
