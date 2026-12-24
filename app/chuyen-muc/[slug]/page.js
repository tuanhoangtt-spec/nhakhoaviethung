import CategoryList from '@/components/CategoryList';
import { categories, getCategory } from '@/js/content';
import { categoryMeta } from '@/js/seo';

export const dynamicParams = false;
export const generateStaticParams = () => categories.map((c) => ({ slug: c.slug }));
export async function generateMetadata({ params }) {
  return categoryMeta(getCategory((await params).slug), 1);
}
export default async function Page({ params }) {
  return <CategoryList slug={(await params).slug} n={1} />;
}
