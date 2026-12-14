import type { NextConfig } from 'next';

// 배포(GitHub Pages)는 /hitejinro, 로컬 개발은 루트(/)에서 바로 보이도록
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? (process.env.NODE_ENV === 'production' ? '/hitejinro' : '');

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
