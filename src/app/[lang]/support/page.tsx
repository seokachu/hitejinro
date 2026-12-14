import type { Metadata } from 'next';
import Link from 'next/link';
import FaqList from '@/components/FaqList';
import SubHero from '@/components/SubHero';
import { FAQ, FAQ_CATS } from '@/content/faq';
import { t } from '@/lib/i18n';
import { pageMeta } from '@/lib/meta';
import { getLang, type LangProps } from '@/lib/route';
import { href } from '@/lib/site';

const DESC = { ko: '자주 묻는 질문을 모았어요.', en: 'Frequently asked questions.' };

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const lang = await getLang(params);
  return pageMeta(lang, 'FAQ', t(DESC, lang), 'support');
}

export default async function Support({ params }: LangProps) {
  const lang = await getLang(params);
  const ko = lang === 'ko';
  return (
    <>
      <SubHero lang={lang} group="support" current="support" desc={t(DESC, lang)} />
      <div className="wrap sub-body">
        <FaqList lang={lang} items={FAQ} cats={FAQ_CATS} />
        <div className="cs reveal">
          <div>
            <h3>{ko ? '원하는 답을 찾지 못하셨나요?' : "Didn't find your answer?"}</h3>
            <p>{ko ? '맥주 080-210-0150 · 소주 080-022-3276 (평일 09:00–18:00)' : 'Beer 080-210-0150 · Soju 080-022-3276 (Weekdays 09:00–18:00)'}</p>
          </div>
          <Link className="btn" href={href(lang, 'support/inquiry')}>
            {ko ? '1:1 문의하기' : 'Contact us'} →
          </Link>
        </div>
      </div>
    </>
  );
}
