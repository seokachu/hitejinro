'use client';

import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { MENU } from '@/content/menu';
import { NEWS } from '@/content/news';
import { BRANDS } from '@/content/brands';
import { PRODUCTS } from '@/content/products';
import { FAQ } from '@/content/faq';
import { dict, t, type Lang } from '@/lib/i18n';
import { href } from '@/lib/site';

type Hit = { title: string; sub: string; path: string };

function Highlight({ text, q }: { text: string; q: string }) {
  if (!q) return <>{text}</>;
  const i = text.toLowerCase().indexOf(q.toLowerCase());
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark>{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length)}
    </>
  );
}

export default function SearchClient({ lang }: { lang: Lang }) {
  const d = dict(lang);
  const params = useSearchParams();
  const router = useRouter();
  const q = (params.get('q') ?? '').trim();
  const [input, setInput] = useState(q);
  const ql = q.toLowerCase();
  const has = (...s: string[]) => s.join(' ').toLowerCase().includes(ql);

  const groups: { label: string; hits: Hit[] }[] = q
    ? [
        {
          label: lang === 'ko' ? '메뉴' : 'Pages',
          hits: MENU.flatMap((m) => m.items.map((it) => ({ title: t(it.label, lang), sub: t(m.label, lang), path: it.path }))).filter((h) => has(h.title, h.sub)),
        },
        {
          label: lang === 'ko' ? '브랜드·제품' : 'Brands & Products',
          hits: [
            ...BRANDS.filter((b) => has(t(b.name, lang), t(b.description, lang))).map((b) => ({ title: t(b.name, lang), sub: t(b.description, lang), path: `brands/${b.slug}` })),
            ...PRODUCTS.filter((p) => has(t(p.name, lang))).map((p) => ({ title: t(p.name, lang), sub: lang === 'ko' ? '전체 제품' : 'All products', path: 'brands/all' })),
          ],
        },
        {
          label: lang === 'ko' ? '소식' : 'News',
          hits: NEWS.filter((n) => has(t(n.title, lang), t(n.summary, lang))).map((n) => ({ title: t(n.title, lang), sub: n.date.replaceAll('-', '.'), path: `news/${n.id}` })),
        },
        {
          label: 'FAQ',
          hits: FAQ.filter((f) => has(t(f.q, lang), t(f.a, lang))).map((f) => ({ title: t(f.q, lang), sub: t(f.a, lang), path: 'support' })),
        },
      ]
    : [];
  const total = groups.reduce((s, g) => s + g.hits.length, 0);

  return (
    <>
      <div className="faq-top">
        <form
          className="search"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            router.replace(`?q=${encodeURIComponent(input.trim())}`, { scroll: false });
          }}
        >
          <label className="sr" htmlFor="sq">
            {d.search}
          </label>
          <input id="sq" className="inp" type="search" placeholder={d.searchPlaceholder} value={input} onChange={(e) => setInput(e.target.value)} autoFocus />
          <button className="btn btn-primary" style={{ height: 56 }}>
            {d.search}
          </button>
        </form>
        {q && (
          <p role="status">
            “<b>{q}</b>” {lang === 'ko' ? `검색 결과 ${total}건` : `— ${total} results`}
          </p>
        )}
      </div>
      {q && total === 0 && <p className="empty">{d.noResult}</p>}
      <div className="sresult">
        {groups
          .filter((g) => g.hits.length)
          .map((g) => (
            <section key={g.label}>
              <h2>
                {g.label} <span>{g.hits.length}</span>
              </h2>
              <ul>
                {g.hits.slice(0, 20).map((h, i) => (
                  <li key={h.path + i}>
                    <Link href={href(lang, h.path)}>
                      <b>
                        <Highlight text={h.title} q={q} />
                      </b>
                      <small>{h.sub}</small>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
      </div>
    </>
  );
}
