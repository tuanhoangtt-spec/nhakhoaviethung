import fs from 'node:fs';
import path from 'node:path';

const dir = path.join(process.cwd(), 'content');
const read = (f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
// Chỉ hiển thị ảnh đã thực sự có trong thư mục public.
export const hasImage = (src) => !!src && fs.existsSync(path.join(process.cwd(), 'public', src));

export const categories = read('chuyen-muc.json');
export const articles = categories.flatMap((c) =>
  read(`bai-viet/${c.slug}.json`).map((a) => ({ ...a, category: c })));
const bySlug = new Map(articles.map((a) => [a.slug, a]));

export const getArticle = (slug) => bySlug.get(slug);
export const getCategory = (slug) => categories.find((c) => c.slug === slug);
export const inCategory = (slug) => articles.filter((a) => a.category.slug === slug);
export const body = (a) =>
  a.html.replace(/<img[^>]*src="([^"]*)"[^>]*>/g, (tag, src) => (hasImage(src) ? tag : ''));
