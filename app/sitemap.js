import { articles, categories } from '@/js/content';
import { SITE } from '@/js/site';
const OWN = { 'bang-gia': '/bang-gia', 'lien-he': '/lien-he', 'gioi-thieu': '/gioi-thieu', 'khuyen-mai-nha-khoa': '/uu-dai' };
export default function sitemap() {
  return ['/', ...categories.map((c) => `/chuyen-muc/${c.slug}`), ...articles.map((a) => OWN[a.slug] || `/bai-viet/${a.slug}`)]
    .map((p) => ({ url: SITE.url + p }));
}
