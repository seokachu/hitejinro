import type { Metadata } from 'next';

export const metadata: Metadata = { title: '하이트진로 | HITEJINRO', robots: { index: false } };

export default function RootRedirectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body style={{ fontFamily: 'system-ui, sans-serif', display: 'grid', placeItems: 'center', minHeight: '100vh', margin: 0, color: '#0d2236' }}>{children}</body>
    </html>
  );
}
