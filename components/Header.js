import Link from 'next/link';
import { SITE, MENU, tel } from '@/js/site';
import { categories } from '@/js/content';

export default function Header() {
  const topics = categories.filter((c) => c.inMenu);
  return (
    <header className="header">
      <div className="wrap bar">
        <Link href="/" className="brand"><strong>{SITE.name}</strong><span>{SITE.slogan}</span></Link>
        <nav aria-label="Menu chính" className="menu">
          {MENU.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
          <details>
            <summary>Chuyên đề</summary>
            <ul>{topics.map((c) => <li key={c.slug}><a href={`/chuyen-muc/${c.slug}`}>{c.name}</a></li>)}</ul>
          </details>
        </nav>
        <a className="call" href={tel(SITE.phones[0])}>Gọi {SITE.phones[0]}</a>
      </div>
    </header>
  );
}
