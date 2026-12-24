import Link from 'next/link';
import Card from '@/components/Card';
import { SITE, SERVICES, tel } from '@/js/site';
import { getCategory, inCategory } from '@/js/content';
import { meta } from '@/js/seo';

export const metadata = meta({ path: '/' });

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap split">
          <div>
            <h1>Nha khoa Việt Hưng trên đường Lê Văn Việt, TP. HCM</h1>
            <p>Răng sứ thẩm mỹ, chỉnh hình răng, cấy ghép implant và chăm sóc răng miệng cho cả gia đình.</p>
            <p className="actions"><a className="call" href={tel(SITE.phones[0])}>Gọi {SITE.phones[0]}</a><Link className="ghost" href="/bang-gia">Xem bảng giá</Link></p>
          </div>
          <dl className="info">
            <dt>Địa chỉ</dt><dd>{SITE.address}</dd>
            <dt>Giờ làm việc</dt><dd>{SITE.hours}</dd>
            <dt>Bác sĩ phụ trách</dt><dd>{SITE.doctor}</dd>
          </dl>
        </div>
      </section>
      <div className="wrap page">
        <section><h2>Dịch vụ nha khoa</h2>
          <ul className="services">{SERVICES.map(getCategory).filter(Boolean).map((c) =>
            <li key={c.slug}><Link href={`/chuyen-muc/${c.slug}`}>{c.name}<span>{c.count} bài viết</span></Link></li>)}</ul>
        </section>
        {['cham-soc-rang-mieng', 'nha-khoa-tre-em'].map(getCategory).filter(Boolean).map((c) =>
          <section key={c.slug}><h2><Link href={`/chuyen-muc/${c.slug}`}>{c.name}</Link></h2>
            <div className="grid">{inCategory(c.slug).slice(0, 3).map((a) => <Card key={a.slug} a={a} />)}</div></section>)}
      </div>
    </>
  );
}
