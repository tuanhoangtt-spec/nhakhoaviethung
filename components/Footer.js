import Link from 'next/link';
import { SITE, MENU, tel } from '@/js/site';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap cols">
        <div><h2>{SITE.name}</h2><address>{SITE.address}<br />{SITE.hours}</address></div>
        <div><h2>Liên hệ</h2>
          {SITE.phones.map((p) => <p key={p}><a href={tel(p)}>{p}</a></p>)}
          <p><a href={tel(SITE.landline)}>ĐT: {SITE.landline}</a></p>
          <p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p></div>
        <div><h2>Thông tin</h2>
          {MENU.map(([h, l]) => <p key={h}><Link href={h}>{l}</Link></p>)}</div>
        <div><h2>Giấy phép</h2><p>Giấy phép hoạt động: {SITE.license}</p><p>Chứng chỉ hành nghề: {SITE.certificate}</p><p>Phụ trách: {SITE.doctor}</p></div>
      </div>
      <p className="wrap">© {new Date().getFullYear()} {SITE.name}</p>
    </footer>
  );
}
