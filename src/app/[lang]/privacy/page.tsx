import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMeta } from '@/lib/meta';
import { getLang, type LangProps } from '@/lib/route';
import { href } from '@/lib/site';

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const lang = await getLang(params);
  return pageMeta(lang, lang === 'ko' ? '개인정보처리방침' : 'Privacy Policy', lang === 'ko' ? '개인정보 처리 방침 안내' : 'How we handle personal data', 'privacy');
}

const KO = [
  ['1. 수집하는 개인정보', ['1:1 문의 시: 이름, 이메일, 연락처(선택), 문의 내용']],
  ['2. 수집 목적', ['문의 접수 및 답변']],
  ['3. 보유 기간', ['문의 처리 완료 후 1년간 보관 후 파기']],
  ['4. 제3자 제공 및 위탁', ['폼 전송 처리: Formspree (문의 데이터 전달 목적)']],
  ['5. 이용자의 권리', ['언제든지 열람·정정·삭제를 요청할 수 있어요. 1:1 문의로 요청해주세요.']],
  ['6. 쿠키', ['연령 확인 결과를 브라우저 세션 저장소에만 저장하며, 별도의 추적 쿠키는 사용하지 않아요.']],
] as const;
const EN = [
  ['1. Data we collect', ['Contact form: name, email, phone (optional), message']],
  ['2. Purpose', ['To receive and answer your inquiry']],
  ['3. Retention', ['Deleted 1 year after the inquiry is resolved']],
  ['4. Processors', ['Form delivery: Formspree (to forward your message)']],
  ['5. Your rights', ['You may request access, correction or deletion at any time via the contact form.']],
  ['6. Cookies', ['Only the age-check result is kept in session storage. No tracking cookies are used.']],
] as const;

export default async function Privacy({ params }: LangProps) {
  const lang = await getLang(params);
  const ko = lang === 'ko';
  return (
    <>
      <section className="sv">
        <div className="wrap" style={{ paddingBottom: 'var(--sp-7)' }}>
          <nav className="crumb" aria-label={ko ? '현재 위치' : 'Breadcrumb'}>
            <Link href={href(lang)}>HOME</Link>›<span aria-current="page">{ko ? '개인정보처리방침' : 'Privacy Policy'}</span>
          </nav>
          <h1>{ko ? '개인정보처리방침' : 'Privacy Policy'}</h1>
          <p className="d">{ko ? '이 사이트는 포트폴리오 목적의 리뉴얼 작업물이에요.' : 'This site is a portfolio redesign project.'}</p>
        </div>
      </section>
      <div className="wrap sub-body">
        <div className="prose">
          {(ko ? KO : EN).map(([h, items]) => (
            <section key={h}>
              <h2>{h}</h2>
              <ul>
                {items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </section>
          ))}
          <section id="email">
            <h2>{ko ? '이메일 무단수집 거부' : 'No unauthorized email collection'}</h2>
            <p>
              {ko
                ? '본 웹사이트에 게시된 이메일 주소가 전자우편 수집 프로그램이나 그 밖의 기술적 장치를 이용하여 무단으로 수집되는 것을 거부하며, 이를 위반 시 정보통신망법에 의해 처벌받을 수 있어요.'
                : 'We refuse the unauthorized collection of email addresses posted on this website by automated programs or other technical means.'}
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
