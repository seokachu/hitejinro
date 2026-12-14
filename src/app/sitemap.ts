import type { MetadataRoute } from 'next';
import { BRANDS } from '@/content/brands';
import { MENU } from '@/content/menu';
import { NEWS } from '@/content/news';
import { LANGS } from '@/lib/i18n';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', ...MENU.flatMap((m) => m.items.map((i) => i.path)), ...BRANDS.map((b) => `brands/${b.slug}`), ...NEWS.map((n) => `news/${n.id}`), 'privacy'];
  const uniq = [...new Set(paths)];
  return uniq.flatMap((p) =>
    LANGS.map((l) => ({
      url: `${SITE_URL}/${l}/${p ? p + '/' : ''}`,
      alternates: { languages: Object.fromEntries(LANGS.map((x) => [x, `${SITE_URL}/${x}/${p ? p + '/' : ''}`])) },
    })),
  );
}
