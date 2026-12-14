import { isLang, type Lang } from './i18n';

export type LangProps = { params: Promise<{ lang: string }> };

export async function getLang(params: LangProps['params']): Promise<Lang> {
  const { lang } = await params;
  return isLang(lang) ? lang : 'ko';
}
