import { SITE } from './site';
export function meta({ title, description = SITE.description, path, image }) {
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: { title: title || SITE.name, description, url: path, siteName: SITE.name, locale: 'vi_VN', type: 'website', images: image ? [image] : undefined },
  };
}
export const jsonLd = (data) => ({ __html: JSON.stringify(data).replace(/</g, '\\u003c') });
export function categoryMeta(c, n) {
  return meta({ title: n > 1 ? `${c.name} - trang ${n}` : c.name, description: `${c.count} bài viết về ${c.name.toLowerCase()} từ Nha khoa Việt Hưng.`, path: `/chuyen-muc/${c.slug}${n > 1 ? '/' + n : ''}` });
}
