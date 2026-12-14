import type { Metadata } from 'next';
import EraNav from '@/components/EraNav';
import SubHero from '@/components/SubHero';
import { HISTORY } from '@/content/company';
import { t } from '@/lib/i18n';
import { pageMeta } from '@/lib/meta';
import { getLang, type LangProps } from '@/lib/route';
import { asset } from '@/lib/site';

const DESC = { ko: '1924년부터 이어온 하이트진로의 100년.', en: 'A hundred years of HITEJINRO since 1924.' };

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const lang = await getLang(params);
  return pageMeta(lang, lang === 'ko' ? '연혁' : 'History', t(DESC, lang), 'company/history');
}

export default async function History({ params }: LangProps) {
  const lang = await getLang(params);
  return (
    <>
      <SubHero lang={lang} group="company" current="company/history" desc={t(DESC, lang)} />
      <EraNav labels={HISTORY.map((e) => `${e.range} ${t(e.title, lang)}`)} />
      <div className="wrap">
        {HISTORY.map((e, i) => (
          <section className="era" id={`era${i}`} key={e.range} aria-labelledby={`era${i}h`}>
            <div className="head">
              <small>{e.range}</small>
              <h2 id={`era${i}h`}>{t(e.title, lang)}</h2>
              <p>{t(e.desc, lang)}</p>
              <div className="pic">
                <img src={asset(e.image)} alt="" loading="lazy" />
              </div>
            </div>
            <div className="years">
              {e.years.map((y) => (
                <div className="year" key={y.year}>
                  <b>{y.year}</b>
                  <ul>
                    {y.items.map((it) => (
                      <li key={it.ko}>{t(it, lang)}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ))}
        <p className="note" style={{ padding: '24px 0 64px' }}>
          {lang === 'ko' ? '※ 주요 연혁만 요약했어요. 세부 연혁은 공식 자료를 참고해주세요.' : '※ Key milestones only. Please refer to official sources for full details.'}
        </p>
      </div>
    </>
  );
}
