import CategoryList, { SIZE } from '@/components/CategoryList';
import { categories, getCategory } from '@/js/content';
import { categoryMeta } from '@/js/seo';

export const dynamicParams = false;
export const generateStaticParams = () => categories.flatMap((c) =>
  Array.from({ length: Math.ceil(c.count / SIZE) - 1 }, (_, i) => ({ slug: c.slug, trang: String(i + 2) })));
export async function generateMetadata({ params }) {
  const { slug, trang } = await params;
  return categoryMeta(getCategory(slug), Number(trang));
}
export default async function Page({ params }) {
  const { slug, trang } = await params;
  return <CategoryList slug={slug} n={Number(trang)} />;
}
