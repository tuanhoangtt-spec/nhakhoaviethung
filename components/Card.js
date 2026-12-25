import Link from 'next/link';
import { cover } from '@/js/content';

export default function Card({ a }) {
  return (
    <article className="card">
      <img src={cover(a)} alt="" loading="lazy" />
      <h3><Link href={`/bai-viet/${a.slug}`}>{a.title}</Link></h3>
      <p>{a.description}</p>
    </article>
  );
}
