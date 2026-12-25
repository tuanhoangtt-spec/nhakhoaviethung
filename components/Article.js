import Link from 'next/link';
import { body, inCategory, getCategory, cover, categoryImage, hasImage } from '@/js/content';
import { jsonLd } from '@/js/seo';
import { SITE, SERVICES, tel } from '@/js/site';

function Item({ href, img, children }) {
  return <li><Link href={href}><img src={img} alt="" loading="lazy" />{children}</Link></li>;
}

export default function Article({ a, path, children, related = false }) {
  const crumbs = [['Trang chủ', '/'], related && [a.category.name, `/chuyen-muc/${a.category.slug}`], [a.title, path]].filter(Boolean);
  const html = body(a);
  const same = related ? inCategory(a.category.slug).filter((x) => x.slug !== a.slug).slice(0, 4) : [];
  const others = SERVICES.filter((s) => s !== a.category.slug).map(getCategory).filter(Boolean).slice(0, 5);
  return (
    <div className="wrap page with-side">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({
        '@context': 'https://schema.org', '@graph': [
          { '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE.url + p })) },
          { '@type': 'Article', headline: a.title, description: a.description, inLanguage: 'vi', mainEntityOfPage: SITE.url + path, image: hasImage(a.image) ? SITE.url + a.image : undefined, publisher: { '@type': 'Dentist', name: SITE.name } },
        ] })} />
      <div className="main">
      <nav className="crumbs" aria-label="Đường dẫn">{crumbs.slice(0, -1).map(([n, p]) => <Link key={p} href={p}>{n}</Link>)}</nav>
      <article className="prose">
        <h1>{a.title}</h1>
        {children}
        {!html.includes('<img') && <img className="cover" src={cover(a)} alt="" />}
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </article>
      <aside className="cta"><p>Cần bác sĩ tư vấn trực tiếp?</p><a className="call" href={tel(SITE.phones[0])}>Gọi {SITE.phones[0]}</a></aside>
      </div>
      <aside className="side">
        <section className="doctor-box">
          <img src="/images/stories/phamviethung.jpg" alt={SITE.doctor} />
          <p>Cần {SITE.doctor} và đội ngũ tư vấn?</p>
          <a className="call" href={tel(SITE.phones[0])}>Gọi {SITE.phones[0]}</a>
        </section>
        {same.length > 0 && <section className="box"><h2>Bài cùng chuyên mục</h2><ul>
          {same.map((x) => <Item key={x.slug} href={`/bai-viet/${x.slug}`} img={cover(x)}>{x.title}</Item>)}
        </ul></section>}
        <section className="box"><h2>Dịch vụ khác</h2><ul>
          {others.map((c) => <Item key={c.slug} href={`/chuyen-muc/${c.slug}`} img={categoryImage(c.slug)}>{c.name}</Item>)}
        </ul></section>
      </aside>
    </div>
  );
}
