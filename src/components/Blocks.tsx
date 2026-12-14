import Link from 'next/link';
import type { Block } from '@/content/pages';
import { t, type Lang } from '@/lib/i18n';
import { asset, href } from '@/lib/site';

function Head({ eyebrow, title, lang }: { eyebrow?: string; title?: { ko: string; en?: string }; lang: Lang }) {
  if (!title) return null;
  return (
    <div className="sec-head reveal">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{t(title, lang)}</h2>
      </div>
    </div>
  );
}

const ext = (p: string) => /^https?:/.test(p);

/** 콘텐츠 블록 렌더러 — ESG·인재채용·회사소개 등 정보형 페이지 공용 */
export default function Blocks({ blocks, lang }: { blocks: Block[]; lang: Lang }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'split':
            return (
              <section key={i} className={`blk split reveal${b.reverse ? ' rev' : ''}`}>
                <div>
                  {b.eyebrow && <p className="eyebrow">{b.eyebrow}</p>}
                  <h2>
                    {t(b.title, lang)}
                    {b.strong && (
                      <>
                        <br />
                        <b>{t(b.strong, lang)}</b>
                      </>
                    )}
                  </h2>
                  {b.text.map((p, j) => (
                    <p key={j}>{t(p, lang)}</p>
                  ))}
                </div>
                <div className="pic">
                  <img src={asset(b.image)} alt="" loading="lazy" />
                </div>
              </section>
            );
          case 'cards':
            return (
              <section key={i} className="blk">
                <Head eyebrow={b.eyebrow} title={b.title} lang={lang} />
                <div className="grid" style={{ '--cols': b.cols ?? 3 } as React.CSSProperties}>
                  {b.items.map((c, j) => (
                    <div key={j} className="card reveal">
                      {c.image && (
                        <div className="pic">
                          <img src={asset(c.image)} alt="" loading="lazy" />
                        </div>
                      )}
                      {c.icon && (
                        <span className="ic" aria-hidden="true">
                          {c.icon}
                        </span>
                      )}
                      <h3>{t(c.title, lang)}</h3>
                      <p>{t(c.text, lang)}</p>
                      {c.link &&
                        (ext(c.link.path) ? (
                          <a className="more" href={c.link.path} target="_blank" rel="noopener noreferrer">
                            {t(c.link.label, lang)} <span aria-hidden="true">↗</span>
                          </a>
                        ) : (
                          <Link className="more" href={href(lang, c.link.path)}>
                            {t(c.link.label, lang)} <span aria-hidden="true">→</span>
                          </Link>
                        ))}
                    </div>
                  ))}
                </div>
              </section>
            );
          case 'stats':
            return (
              <section key={i} className="blk reveal">
                <Head eyebrow={b.eyebrow} title={b.title} lang={lang} />
                <div className="stats">
                  {b.items.map((s, j) => (
                    <div key={j}>
                      <b>{t(s.value, lang)}</b>
                      <span>{t(s.label, lang)}</span>
                    </div>
                  ))}
                </div>
                {b.note && <p className="note">{t(b.note, lang)}</p>}
              </section>
            );
          case 'steps':
            return (
              <section key={i} className="blk">
                <Head eyebrow={b.eyebrow} title={b.title} lang={lang} />
                <div className="steps" style={b.items.length !== 4 ? { gridTemplateColumns: `repeat(auto-fit,minmax(180px,1fr))` } : undefined}>
                  {b.items.map((s, j) => (
                    <div key={j} className="step reveal">
                      <h3>{t(s.title, lang)}</h3>
                      <p>{t(s.text, lang)}</p>
                    </div>
                  ))}
                </div>
              </section>
            );
          case 'table':
            return (
              <section key={i} className="blk reveal">
                <Head eyebrow={b.eyebrow} title={b.title} lang={lang} />
                <div className="tbl-wrap">
                  <table className="tbl">
                    <thead>
                      <tr>
                        {b.head.map((h, j) => (
                          <th key={j} scope="col">
                            {t(h, lang)}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {b.rows.map((r, j) => (
                        <tr key={j}>
                          {r.map((c, k) => (
                            <td key={k}>{t(c, lang)}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {b.note && <p className="note">{t(b.note, lang)}</p>}
              </section>
            );
          case 'banner':
            return (
              <section key={i} className="blk banner reveal">
                <div>
                  <h3>{t(b.title, lang)}</h3>
                  <p>{t(b.text, lang)}</p>
                </div>
                {ext(b.link.path) ? (
                  <a className="btn btn-primary" href={b.link.path} target="_blank" rel="noopener noreferrer">
                    {t(b.link.label, lang)} ↗
                  </a>
                ) : (
                  <Link className="btn btn-primary" href={href(lang, b.link.path)}>
                    {t(b.link.label, lang)} →
                  </Link>
                )}
              </section>
            );
          case 'note':
            return (
              <p key={i} className="note">
                {t(b.text, lang)}
              </p>
            );
        }
      })}
    </>
  );
}
