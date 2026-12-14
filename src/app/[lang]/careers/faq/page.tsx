import type { Metadata } from 'next';
import FaqList from '@/components/FaqList';
import SubHero from '@/components/SubHero';
import { CAREER_FAQ, CAREER_FAQ_CATS } from '@/content/faq';
import { t } from '@/lib/i18n';
import { pageMeta } from '@/lib/meta';
import { getLang, type LangProps } from '@/lib/route';

const DESC = { ko: '지원자분들이 자주 묻는 질문이에요.', en: 'Frequently asked questions from applicants.' };

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const lang = await getLang(params);
  return pageMeta(lang, lang === 'ko' ? '지원자 FAQ' : 'Applicant FAQ', t(DESC, lang), 'careers/faq');
}

export default async function CareerFaq({ params }: LangProps) {
  const lang = await getLang(params);
  return (
    <>
      <SubHero lang={lang} group="careers" current="careers/faq" desc={t(DESC, lang)} />
      <div className="wrap sub-body">
        <FaqList lang={lang} items={CAREER_FAQ} cats={CAREER_FAQ_CATS} />
      </div>
    </>
  );
}
