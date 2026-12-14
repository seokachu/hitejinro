// 정적 export 후처리: GitHub Pages용 404.html 교체 + .nojekyll
import { writeFileSync } from 'node:fs';

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '/hitejinro';
const html = `<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>404 | 하이트진로</title><meta name="robots" content="noindex">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<style>
*{box-sizing:border-box;margin:0}body{font-family:'Pretendard Variable',system-ui,sans-serif;color:#0d2236;min-height:100vh;display:grid;place-items:center;text-align:center;padding:24px;background:radial-gradient(900px 400px at 85% 0%,#d6efff,transparent 60%),linear-gradient(180deg,#f5fbff,#eaf6ff)}
.logo{font-weight:900;letter-spacing:.14em;color:#0a3d6b;font-size:18px;text-decoration:none}.logo span{color:#0078c8}
b{display:block;font-size:clamp(5rem,4rem + 6vw,9rem);font-weight:900;line-height:1;margin-top:32px;background:linear-gradient(90deg,#0078c8,#7cc8f5);-webkit-background-clip:text;background-clip:text;color:transparent}
h1{font-size:28px;margin:16px 0 8px}p{color:#5b7186;margin-bottom:32px}
a.btn{display:inline-flex;height:52px;align-items:center;padding:0 32px;border-radius:999px;background:#0a3d6b;color:#fff;text-decoration:none;font-weight:500;margin:4px}a.btn:hover{background:#0078c8}
a.btn.line{background:transparent;color:#0d2236;border:1.5px solid #0d2236}
:focus-visible{outline:3px solid #0078c8;outline-offset:3px}
</style></head><body><main>
<a class="logo" href="${base}/">HITE<span>JINRO</span></a>
<b>404</b><h1>페이지를 찾을 수 없어요</h1><p>주소가 바뀌었거나 삭제된 페이지예요.<br>Page not found.</p>
<a class="btn" href="${base}/ko/">홈으로</a><a class="btn line" href="${base}/en/">English Home</a>
</main></body></html>
`;
writeFileSync('out/404.html', html);
writeFileSync('out/.nojekyll', '');
console.log('postbuild: 404.html, .nojekyll written');
