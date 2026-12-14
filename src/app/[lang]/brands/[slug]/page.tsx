import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Tabs from '@/components/Tabs';
import VideoButton from '@/components/VideoButton';
import { BRANDS, getBrand } from '@/content/brands';
import { dict, t } from '@/lib/i18n';
import { pageMeta } from '@/lib/meta';
import { asset, href } from '@/lib/site';
import { getLang } from '@/lib/route';

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return BRANDS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const lang = await getLang(params);
  const b = getBrand(slug);
  if (!b) return {};
  return pageMeta(lang, t(b.name, lang), t(b.description, lang), `brands/${slug}`);
}

export default async function BrandDetail({ params }: Props) {
  const { slug } = await params;
  const lang = await getLang(params);
  const b = getBrand(slug);
  if (!b) notFound();
  const d = dict(lang);
  const ko = lang === 'ko';
  const i = BRANDS.indexOf(b);
  const prev = BRANDS[(i + BRANDS.length - 1) % BRANDS.length];
  const next = BRANDS[(i + 1) % BRANDS.length];
  const accent = { '--accent': b.theme.accent, '--orb': b.theme.orb } as React.CSSProperties;
  const pending = ko ? '실제 광고 영상으로 교체 예정이에요' : 'The actual commercial will be embedded here';

  const info = (
    <div className="sub-body" style={{ paddingTop: 'var(--sp-8)' }}>
      <div className="sec-head reveal" style={{ marginBottom: 'var(--sp-6)' }}>
        <div>
          <p className="eyebrow" style={{ color: b.theme.accent }}>
            Process
          </p>
          <h2>
            {ko ? (
              <>
                {t(b.name, lang)}를 만드는 <b>4단계</b>
              </>
            ) : (
              <>
                How {t(b.name, lang)} is made, <b>in 4 steps</b>
              </>
            )}
          </h2>
        </div>
      </div>
      <div className="steps">
        {b.process.map((s) => (
          <div className="step reveal" key={s.title.ko}>
            <h3>{t(s.title, lang)}</h3>
            <p>{t(s.desc, lang)}</p>
          </div>
        ))}
      </div>
    </div>
  );
  const cf = (
    <div className="sub-body" style={{ paddingTop: 'var(--sp-8)' }}>
      <div className="cfs">
        {b.cf.map((c, j) => (
          <VideoButton key={j} className="cf reveal" title={t(c.title, lang)} thumb={c.thumb} youtubeId={c.youtubeId} closeLabel={d.close} pendingLabel={pending}>
            <img src={asset(c.thumb)} alt="" loading="lazy" />
            <span aria-hidden="true">▶</span>
            <em>{t(c.title, lang)}</em>
          </VideoButton>
        ))}
      </div>
    </div>
  );
  const print = (
    <div className="sub-body" style={{ paddingTop: 'var(--sp-8)' }}>
      <div className="cfs">
        {[b.image, '/images/brand_bg_' + (i + 1) + '.png', b.cf[2].thumb].map((src, j) => (
          <figure className="cf reveal" key={j} style={{ background: 'var(--bg-brand)' }}>
            <img src={asset(src)} alt="" loading="lazy" style={{ objectFit: j === 0 ? 'contain' : 'cover', opacity: 1 }} />
            <em>{`${t(b.name, lang)} PRINT 0${j + 1}`}</em>
          </figure>
        ))}
      </div>
    </div>
  );

  return (
    <div style={accent}>
      <section className="bhero" style={{ background: b.theme.bg }}>
        <div className="wrap">
          <div>
            <nav className="crumb" aria-label={ko ? '현재 위치' : 'Breadcrumb'}>
              <Link href={href(lang)}>HOME</Link>›<Link href={href(lang, 'brands')}>{ko ? '브랜드' : 'Brands'}</Link>›<span aria-current="page">{t(b.name, lang)}</span>
            </nav>
            <p className="eyebrow" style={{ marginTop: 'var(--sp-5)', color: b.theme.accent }}>
              {t(b.eyebrow, lang)}
            </p>
            <h1>{t(b.name, lang)}</h1>
            <p className="lead">{t(b.description, lang)}</p>
            <dl className="spec">
              {b.spec.map((s) => (
                <div key={s.label.ko} style={{ display: 'contents' }}>
                  <dt>{t(s.label, lang)}</dt>
                  <dd>{t(s.value, lang)}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="pic">
            <img src={asset(b.image)} alt={`${t(b.name, lang)} ${ko ? '제품' : 'product'}`} />
          </div>
        </div>
      </section>
      <div className="wrap">
        <Tabs
          className="btabs"
          tabs={[
            { label: ko ? '제품 정보' : 'Product', content: info },
            { label: 'TV CF', content: cf },
            { label: 'PRINT', content: print },
          ]}
        />
        <nav className="prevnext" aria-label={ko ? '다른 브랜드' : 'Other brands'} style={{ marginBottom: 'var(--section-y)' }}>
          <Link href={href(lang, `brands/${prev.slug}`)}>
            <small>← {d.prevBrand}</small>
            <b>{t(prev.name, lang)}</b>
          </Link>
          <Link href={href(lang, `brands/${next.slug}`)} style={{ textAlign: 'right' }}>
            <small>{d.nextBrand} →</small>
            <b>{t(next.name, lang)}</b>
          </Link>
        </nav>
      </div>
    </div>
  );
}
