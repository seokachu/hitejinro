'use client';

import { useState } from 'react';
import { PRODUCTS, PRODUCT_CATEGORIES } from '@/content/products';
import { dict, t, type Lang } from '@/lib/i18n';
import { asset } from '@/lib/site';

export default function ProductFilter({ lang }: { lang: Lang }) {
  const d = dict(lang);
  const [cat, setCat] = useState<string>('all');
  const list = PRODUCTS.filter((p) => cat === 'all' || p.category === cat);
  const label = (k: string) => t(PRODUCT_CATEGORIES.find((c) => c.key === k)!.label, lang);
  return (
    <>
      <div className="listbar">
        <p style={{ fontSize: 'var(--fs-small)' }} role="status">
          {d.total} <b style={{ color: 'var(--text-brand)' }}>{list.length}</b>
          {d.count}
        </p>
        <div className="pills" role="group" aria-label={lang === 'ko' ? '주종' : 'Category'} style={{ justifyContent: 'flex-start' }}>
          {PRODUCT_CATEGORIES.map((c) => (
            <button key={c.key} aria-pressed={cat === c.key} onClick={() => setCat(c.key)}>
              {t(c.label, lang)}
            </button>
          ))}
        </div>
      </div>
      <ul className="pgrid" style={{ listStyle: 'none' }}>
        {list.map((p) => (
          <li key={p.image} className="pcard">
            <div className="pic">
              <img src={asset(p.image)} alt="" loading="lazy" />
            </div>
            <b>{t(p.name, lang)}</b>
            <small>{label(p.category)}</small>
          </li>
        ))}
      </ul>
    </>
  );
}
