import Article from '@/components/Article';
import { getArticle, body } from '@/js/content';
import { meta } from '@/js/seo';
import { SITE, tel } from '@/js/site';

export const metadata = meta({ title: 'Bảng giá nha khoa', path: '/bang-gia' });
export default function Page() {
  const a = getArticle('bang-gia');
  return <Article a={a} path="/bang-gia">{!/<img/.test(body(a)) && <p>Vui lòng gọi <a href={tel(SITE.phones[0])}>{SITE.phones[0]}</a> để nhận bảng giá mới nhất.</p>}</Article>;
}
