import Link from 'next/link';
import { body, inCategory, hasImage } from '@/js/content';
import { jsonLd } from '@/js/seo';
import { SITE, tel } from '@/js/site';
import Card from './Card';

export default function Article({ a, path, children, related = false }) {
  const crumbs = [['Trang chủ', '/'], related && [a.category.name, `/chuyen-muc/${a.category.slug}`], [a.title, path]].filter(Boolean);
  const html = body(a);
  return (
    <div className="wrap page">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({
        '@context': 'https://schema.org', '@graph': [
          { '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE.url + p })) },
          { '@type': 'Article', headline: a.title, description: a.description, inLanguage: 'vi', mainEntityOfPage: SITE.url + path, image: hasImage(a.image) ? SITE.url + a.image : undefined, publisher: { '@type': 'Dentist', name: SITE.name } },
        ] })} />
      <nav className="crumbs" aria-label="Đường dẫn">{crumbs.slice(0, -1).map(([n, p]) => <Link key={p} href={p}>{n}</Link>)}</nav>
      <article className="prose">
        <h1>{a.title}</h1>
        {children}
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </article>
      <aside className="cta"><p>Cần bác sĩ tư vấn trực tiếp?</p><a className="call" href={tel(SITE.phones[0])}>Gọi {SITE.phones[0]}</a></aside>
      {related && <section><h2>Bài cùng chuyên mục</h2><div className="grid">
        {inCategory(a.category.slug).filter((x) => x.slug !== a.slug).slice(0, 3).map((x) => <Card key={x.slug} a={x} />)}
      </div></section>}
    </div>
  );
}
