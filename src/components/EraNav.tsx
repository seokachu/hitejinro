'use client';

import { useEffect, useState } from 'react';

/** 연혁 시대 탭 — 스크롤 위치에 따라 활성 표시 */
export default function EraNav({ labels }: { labels: string[] }) {
  const [on, setOn] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) setOn(Number(e.target.id.replace('era', '')));
        }),
      { rootMargin: '-40% 0px -55% 0px' },
    );
    document.querySelectorAll('.era').forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  return (
    <div className="eras">
      <div className="wrap">
        {labels.map((l, i) => (
          <a key={l} href={`#era${i}`} className={on === i ? 'on' : undefined} aria-current={on === i ? 'location' : undefined}>
            {l}
          </a>
        ))}
      </div>
    </div>
  );
}
