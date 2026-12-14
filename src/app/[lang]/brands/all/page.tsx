import type { Metadata } from 'next';
import ProductFilter from '@/components/ProductFilter';
import SubHero from '@/components/SubHero';
import { t } from '@/lib/i18n';
import { pageMeta } from '@/lib/meta';
import { getLang, type LangProps } from '@/lib/route';

const DESC = { ko: '하이트진로의 모든 제품을 주종별로 살펴보세요.', en: 'Browse all our products by category.' };

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const lang = await getLang(params);
  return pageMeta(lang, lang === 'ko' ? '전체 제품' : 'All Products', t(DESC, lang), 'brands/all');
}

export default async function AllProducts({ params }: LangProps) {
  const lang = await getLang(params);
  return (
    <>
      <SubHero lang={lang} group="brands" current="brands/all" desc={t(DESC, lang)} />
      <div className="wrap sub-body">
        <ProductFilter lang={lang} />
      </div>
    </>
  );
}
