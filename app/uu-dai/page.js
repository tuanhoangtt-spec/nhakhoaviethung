import Article from '@/components/Article';
import { getArticle, body } from '@/js/content';
import { meta } from '@/js/seo';
import { SITE, tel } from '@/js/site';

export const metadata = meta({ title: 'Ưu đãi nha khoa', path: '/uu-dai' });
export default function Page() {
  const a = getArticle('khuyen-mai-nha-khoa');
  return <Article a={a} path="/uu-dai"></Article>;
}
