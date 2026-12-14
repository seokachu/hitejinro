'use client';

import Link from 'next/link';
import { useState } from 'react';
import { NEWS, NEWS_CATEGORY, NEWS_PER_PAGE } from '@/content/news';
import { dict, t, type Lang } from '@/lib/i18n';
import { asset, href } from '@/lib/site';

export default function NewsList({ lang, page }: { lang: Lang; page: number }) {
  const d = dict(lang);
  const [field, setField] = useState<'title' | 'body'>('title');
  const [input, setInput] = useState('');
  const [q, setQ] = useState('');
  const query = q.trim().toLowerCase();
  const searching = query.length > 0;
  const filtered = searching
    ? NEWS.filter((n) => (field === 'title' ? t(n.title, lang) : t(n.title, lang) + t(n.summary, lang) + n.body.map((b) => t(b, lang)).join(' ')).toLowerCase().includes(query))
    : NEWS;
  const pages = Math.max(1, Math.ceil(NEWS.length / NEWS_PER_PAGE));
  const list = searching ? filtered : NEWS.slice((page - 1) * NEWS_PER_PAGE, page * NEWS_PER_PAGE);
  const pageHref = (n: number) => href(lang, n === 1 ? 'news' : `news/page/${n}`);

  return (
    <>
      <div className="listbar">
        <p style={{ fontSize: 'var(--fs-small)' }} role="status">
          {d.total} <b style={{ color: 'var(--text-brand)' }}>{filtered.length.toLocaleString()}</b>
          {d.count}
        </p>
        <form
          className="search"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            setQ(input);
          }}
        >
          <label className="sr" htmlFor="nsel">
            {lang === 'ko' ? '검색 조건' : 'Search field'}
          </label>
          <select id="nsel" className="sel" value={field} onChange={(e) => setField(e.target.value as 'title' | 'body')}>
            <option value="title">{lang === 'ko' ? '제목' : 'Title'}</option>
            <option value="body">{lang === 'ko' ? '제목+내용' : 'Title + body'}</option>
          </select>
          <label className="sr" htmlFor="nq">
            {d.search}
          </label>
          <input id="nq" className="inp" type="search" placeholder={d.searchPlaceholder} value={input} onChange={(e) => {
            setInput(e.target.value);
            if (!e.target.value) setQ('');
          }} />
          <button className="btn btn-primary btn-sm" style={{ height: 48 }}>
            {d.search}
          </button>
        </form>
      </div>
      {list.length ? (
        <div className="cards">
          {list.map((n) => (
            <Link key={n.id} className="ncard reveal" href={href(lang, `news/${n.id}`)}>
              <div className="thumb">
                <img src={asset(n.thumb)} alt="" loading="lazy" />
              </div>
              <div className="meta">
                <span className="chip">{t(NEWS_CATEGORY[n.category], lang)}</span>
                <time dateTime={n.date}>{n.date.replaceAll('-', '.')}</time>
              </div>
              <h3>{t(n.title, lang)}</h3>
              <p>{t(n.summary, lang)}</p>
            </Link>
          ))}
        </div>
      ) : (
        <p className="empty">{d.noResult}</p>
      )}
      {!searching && pages > 1 && (
        <nav className="pager" aria-label={d.page}>
          {page > 1 ? (
            <Link href={pageHref(page - 1)} aria-label={d.prev}>
              ‹
            </Link>
          ) : (
            <span aria-hidden="true">‹</span>
          )}
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <Link key={n} href={pageHref(n)} aria-current={n === page ? 'page' : undefined}>
              {n}
            </Link>
          ))}
          {page < pages ? (
            <Link href={pageHref(page + 1)} aria-label={d.next}>
              ›
            </Link>
          ) : (
            <span aria-hidden="true">›</span>
          )}
        </nav>
      )}
    </>
  );
}
