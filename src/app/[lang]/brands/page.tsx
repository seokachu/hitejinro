import type { Metadata } from 'next';
import Link from 'next/link';
import SubHero from '@/components/SubHero';
import { BRANDS } from '@/content/brands';
import { findMenu } from '@/content/menu';
import { dict, t } from '@/lib/i18n';
import { pageMeta } from '@/lib/meta';
import { getLang, type LangProps } from '@/lib/route';
import { asset, href } from '@/lib/site';

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const lang = await getLang(params);
  return pageMeta(lang, lang === 'ko' ? '브랜드' : 'Brands', t(findMenu('brands').desc, lang), 'brands');
}

export default async function Brands({ params }: LangProps) {
  const lang = await getLang(params);
  const d = dict(lang);
  return (
    <>
      <SubHero lang={lang} group="brands" current="brands" />
      <div className="wrap sub-body">
        <div className="blist">
          {BRANDS.map((b) => (
            <Link key={b.slug} href={href(lang, `brands/${b.slug}`)} className="bitem reveal" style={{ background: b.theme.bg, '--orb': b.theme.orb } as React.CSSProperties}>
              <div>
                <p className="eyebrow" style={{ color: b.theme.accent }}>
                  {t(b.eyebrow, lang)}
                </p>
                <h2>{t(b.name, lang)}</h2>
                <p>{t(b.description, lang)}</p>
                <span className="more" style={{ color: b.theme.accent }}>
                  {d.viewBrand} <span aria-hidden="true">→</span>
                </span>
              </div>
              <div className="pic">
                <img src={asset(b.image)} alt="" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
