import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import CopyButton from '@/components/CopyButton';
import SubHero from '@/components/SubHero';
import { NEWS, NEWS_CATEGORY, getNews } from '@/content/news';
import { dict, t } from '@/lib/i18n';
import { pageMeta } from '@/lib/meta';
import { getLang } from '@/lib/route';
import { SITE_URL, asset, href } from '@/lib/site';

type Props = { params: Promise<{ lang: string; id: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return NEWS.map((n) => ({ id: n.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await getLang(params);
  const { id } = await params;
  const n = getNews(id);
  if (!n) return {};
  return pageMeta(lang, t(n.title, lang), t(n.summary, lang), `news/${id}`);
}

export default async function NewsDetail({ params }: Props) {
  const lang = await getLang(params);
  const { id } = await params;
  const n = getNews(id);
  if (!n) notFound();
  const d = dict(lang);
  const ko = lang === 'ko';
  const idx = NEWS.indexOf(n);
  const newer = NEWS[idx - 1];
  const older = NEWS[idx + 1];
  return (
    <>
      <SubHero lang={lang} group="news" current="news" />
      <div className="wrap sub-body">
        <article className="article">
          <header>
            <div className="meta">
              <span className="chip">{t(NEWS_CATEGORY[n.category], lang)}</span>
              <time dateTime={n.date}>{n.date.replaceAll('-', '.')}</time>
            </div>
            <h1>{t(n.title, lang)}</h1>
          </header>
          <figure>
            <img src={asset(n.thumb)} alt="" />
          </figure>
          <div className="body">
            {n.body.map((p, i) => (
              <p key={i}>{t(p, lang)}</p>
            ))}
          </div>
          <p className="note">{ko ? '※ 포트폴리오용 예시 기사예요.' : '※ Sample article for portfolio purposes.'}</p>
          <div className="foot">
            <dl className="adj">
              <dt>{d.prev}</dt>
              <dd>{older ? <Link href={href(lang, `news/${older.id}`)}>{t(older.title, lang)}</Link> : '—'}</dd>
              <dt>{d.next}</dt>
              <dd>{newer ? <Link href={href(lang, `news/${newer.id}`)}>{t(newer.title, lang)}</Link> : '—'}</dd>
            </dl>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
              <CopyButton text={`${SITE_URL}/${lang}/news/${n.id}/`} label={ko ? '링크 복사' : 'Copy link'} done={ko ? '링크를 복사했어요' : 'Link copied'} />
              <Link className="btn btn-primary btn-sm" href={href(lang, 'news')}>
                {d.list}
              </Link>
            </div>
          </div>
        </article>
      </div>
    </>
  );
}
