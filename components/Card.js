import Link from 'next/link';
import { hasImage } from '@/js/content';

export default function Card({ a }) {
  return (
    <article className="card">
      {hasImage(a.image) && <img src={a.image} alt="" loading="lazy" />}
      <h3><Link href={`/bai-viet/${a.slug}`}>{a.title}</Link></h3>
      <p>{a.description}</p>
    </article>
  );
}
