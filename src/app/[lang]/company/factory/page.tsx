import type { Metadata } from 'next';
import SubHero from '@/components/SubHero';
import Tabs from '@/components/Tabs';
import { FACTORIES } from '@/content/company';
import { t, type Lang } from '@/lib/i18n';
import { pageMeta } from '@/lib/meta';
import { getLang, type LangProps } from '@/lib/route';
import { asset } from '@/lib/site';

const DESC = { ko: '맑은 물과 깨끗한 공정, 하이트진로가 만들어지는 곳.', en: 'Where HITEJINRO is made — clean water, clean process.' };

function Grid({ lang, type }: { lang: Lang; type: 'beer' | 'soju' }) {
  return (
    <div className="fgrid" style={{ marginTop: 'var(--sp-6)' }}>
      {FACTORIES.filter((f) => f.type === type).map((f) => (
        <article className="fcard" key={f.id}>
          <div className="pic">
            <img src={asset(f.image)} alt="" loading="lazy" />
          </div>
          <div className="body">
            <h3>{t(f.name, lang)}</h3>
            <p>{t(f.desc, lang)}</p>
            <dl>
              <dt>{lang === 'ko' ? '위치' : 'Location'}</dt>
              <dd>{t(f.region, lang)}</dd>
              <dt>{lang === 'ko' ? '주요 제품' : 'Products'}</dt>
              <dd>{t(f.products, lang)}</dd>
            </dl>
          </div>
        </article>
      ))}
    </div>
  );
}

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const lang = await getLang(params);
  return pageMeta(lang, lang === 'ko' ? '공장소개' : 'Factories', t(DESC, lang), 'company/factory');
}

export default async function Factory({ params }: LangProps) {
  const lang = await getLang(params);
  const ko = lang === 'ko';
  return (
    <>
      <SubHero lang={lang} group="company" current="company/factory" desc={t(DESC, lang)} />
      <div className="wrap sub-body">
        <Tabs
          className="btabs"
          tabs={[
            { label: ko ? '맥주 공장' : 'Breweries', content: <Grid lang={lang} type="beer" /> },
            { label: ko ? '소주 공장' : 'Distilleries', content: <Grid lang={lang} type="soju" /> },
          ]}
        />
        <div className="banner reveal" style={{ marginTop: 'var(--sp-8)' }}>
          <div>
            <h3>{ko ? '공장 견학' : 'Factory tours'}</h3>
            <p>{ko ? '맥주·소주가 만들어지는 과정을 직접 보고 체험해보세요. (만 19세 이상 시음 가능)' : 'See how our beer and soju are made. (Tasting for ages 19+)'}</p>
          </div>
        </div>
        <p className="note">{ko ? '※ 공장 정보는 포트폴리오용 예시예요.' : '※ Factory information is sample content.'}</p>
      </div>
    </>
  );
}
