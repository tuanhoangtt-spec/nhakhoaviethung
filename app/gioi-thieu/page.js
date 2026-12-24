import Article from '@/components/Article';
import { getArticle, body } from '@/js/content';
import { meta } from '@/js/seo';
import { SITE, tel } from '@/js/site';

export const metadata = meta({ title: 'Giới thiệu', path: '/gioi-thieu' });
export default function Page() {
  const a = getArticle('gioi-thieu');
  return <Article a={a} path="/gioi-thieu"></Article>;
}
