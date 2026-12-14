import next from 'eslint-config-next';

const config = [
  { ignores: ['out/**', '.next/**', 'public/**', 'docs/**', 'node_modules/**'] },
  ...next,
  { rules: { '@next/next/no-img-element': 'off' } },
];

export default config;
