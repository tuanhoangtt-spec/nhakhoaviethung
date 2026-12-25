import Link from 'next/link';

export default function Card({ a }) {
  return (
    <article className={a.cover ? 'card' : 'card text'}>
      {a.cover && <img src={a.cover} alt="" loading="lazy" />}
      <h3><Link href={`/bai-viet/${a.slug}`}>{a.title}</Link></h3>
      <p>{a.description}</p>
    </article>
  );
}
