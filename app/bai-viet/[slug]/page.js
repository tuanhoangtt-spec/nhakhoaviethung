import Article from '@/components/Article';
import { articles, getArticle, hasImage } from '@/js/content';
import { meta } from '@/js/seo';

const OWN_PAGE = ['bang-gia', 'lien-he', 'gioi-thieu', 'khuyen-mai-nha-khoa'];
export const dynamicParams = false;
export const generateStaticParams = () => articles.filter((a) => !OWN_PAGE.includes(a.slug)).map((a) => ({ slug: a.slug }));
export async function generateMetadata({ params }) {
  const a = getArticle((await params).slug);
  return meta({ title: a.title, description: a.description, path: `/bai-viet/${a.slug}`, image: hasImage(a.image) ? a.image : undefined });
}
export default async function Page({ params }) {
  const a = getArticle((await params).slug);
  return <Article a={a} path={`/bai-viet/${a.slug}`} related />;
}
