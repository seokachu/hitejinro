import type { Metadata } from 'next';
import InquiryForm from '@/components/InquiryForm';
import SubHero from '@/components/SubHero';
import { t } from '@/lib/i18n';
import { pageMeta } from '@/lib/meta';
import { getLang, type LangProps } from '@/lib/route';

const DESC = { ko: '궁금한 점을 남겨주시면 이메일로 답변드려요.', en: 'Leave your question and we will reply by email.' };

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const lang = await getLang(params);
  return pageMeta(lang, lang === 'ko' ? '1:1 문의' : 'Contact Us', t(DESC, lang), 'support/inquiry');
}

export default async function Inquiry({ params }: LangProps) {
  const lang = await getLang(params);
  const ko = lang === 'ko';
  const info = ko
    ? [['상담 시간', '평일 09:00–18:00'], ['답변 기간', '영업일 기준 평균 2일'], ['답변 확인', '입력한 이메일로 발송']]
    : [['Hours', 'Weekdays 09:00–18:00'], ['Response', 'About 2 business days'], ['Reply', 'Sent to your email']];
  return (
    <>
      <SubHero lang={lang} group="support" current="support/inquiry" desc={t(DESC, lang)} />
      <div className="wrap sub-body">
        <div className="info">
          {info.map(([k, v]) => (
            <div key={k}>
              <b>{k}</b>
              <span>{v}</span>
            </div>
          ))}
        </div>
        <InquiryForm lang={lang} />
      </div>
    </>
  );
}
