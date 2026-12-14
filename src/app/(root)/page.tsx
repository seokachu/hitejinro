const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
// 브라우저 언어가 한국어가 아니면 /en/, 아니면 /ko/ 로 이동
const SCRIPT = `(function(){var l=(navigator.languages&&navigator.languages[0]||navigator.language||'ko').toLowerCase();location.replace('${base}/'+(l.indexOf('ko')===0?'ko':'en')+'/'+location.search+location.hash)})();`;

export default function RootPage() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
      <noscript>
        <meta httpEquiv="refresh" content={`0; url=${base}/ko/`} />
      </noscript>
      <p>
        <a href={`${base}/ko/`}>한국어</a> · <a href={`${base}/en/`}>English</a>
      </p>
    </>
  );
}
