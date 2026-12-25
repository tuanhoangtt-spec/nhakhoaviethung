import { uniqueCovers } from '@/js/content';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Card from './Card';
import { getCategory, inCategory } from '@/js/content';

export const SIZE = 12;
export default function CategoryList({ slug, n }) {
  const c = getCategory(slug);
  if (!c) notFound();
  const list = inCategory(slug), pages = Math.ceil(list.length / SIZE);
  return (
    <div className="wrap page">
      <h1>{c.name}</h1>
      <div className="grid">{uniqueCovers(list.slice((n - 1) * SIZE, n * SIZE)).map((a) => <Card key={a.slug} a={a} />)}</div>
      {pages > 1 && <nav className="pager" aria-label="Phân trang">
        {Array.from({ length: pages }, (_, i) => <Link key={i} aria-current={i + 1 === n ? 'page' : undefined} href={`/chuyen-muc/${slug}${i ? '/' + (i + 1) : ''}`}>{i + 1}</Link>)}
      </nav>}
    </div>
  );
}
