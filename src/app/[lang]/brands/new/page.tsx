import type { Metadata } from 'next';
import SubHero from '@/components/SubHero';
import { NEW_PRODUCTS } from '@/content/products';
import { t } from '@/lib/i18n';
import { pageMeta } from '@/lib/meta';
import { getLang, type LangProps } from '@/lib/route';
import { asset } from '@/lib/site';

const DESC = { ko: '새롭게 선보이는 하이트진로의 제품을 만나보세요.', en: 'Meet our latest products.' };

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const lang = await getLang(params);
  return pageMeta(lang, lang === 'ko' ? '신제품' : 'New Products', t(DESC, lang), 'brands/new');
}

export default async function NewProducts({ params }: LangProps) {
  const lang = await getLang(params);
  return (
    <>
      <SubHero lang={lang} group="brands" current="brands/new" desc={t(DESC, lang)} />
      <div className="wrap sub-body">
        <div className="newp">
          {NEW_PRODUCTS.map((p) => (
            <article key={p.pc} className="reveal" style={{ '--c': p.color } as React.CSSProperties}>
              <div>
                <span className="chip">{t(p.tag, lang)}</span>
                <h2>{t(p.name, lang)}</h2>
                <p>{t(p.desc, lang)}</p>
              </div>
              <div className="pic">
                <picture>
                  <source media="(max-width: 640px)" srcSet={asset(p.mobile)} />
                  <img src={asset(p.pc)} alt={t(p.name, lang)} loading="lazy" />
                </picture>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
