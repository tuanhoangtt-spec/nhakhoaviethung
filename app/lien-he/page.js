import { SITE, tel } from '@/js/site';
import { meta } from '@/js/seo';

export const metadata = meta({ title: 'Liên hệ và chỉ đường', path: '/lien-he' });
const map = 'https://www.google.com/maps?output=embed&q=' + encodeURIComponent('Nha khoa Việt Hưng, ' + SITE.address);

export default function Page() {
  return (
    <div className="wrap page">
      <h1>Liên hệ Nha khoa Việt Hưng</h1>
      <div className="split">
        <div>
          <p><strong>Địa chỉ:</strong> {SITE.address}</p>
          <p><strong>Giờ làm việc:</strong> {SITE.hours}</p>
          <p><strong>Điện thoại bàn:</strong> <a href={tel(SITE.landline)}>{SITE.landline}</a></p>
          {SITE.phones.map((p) => <p key={p}><strong>Hotline:</strong> <a href={tel(p)}>{p}</a></p>)}
          <p className="actions">
            <a className="call" href={'https://zalo.me/' + SITE.phones[0].replace(/\D/g, '')}>Nhắn Zalo</a>
            <a className="ghost" href={`mailto:${SITE.email}?subject=${encodeURIComponent('Đặt lịch khám')}`}>Gửi email</a>
          </p>
        </div>
        <iframe title="Bản đồ đến Nha khoa Việt Hưng" src={map} loading="lazy" />
      </div>
    </div>
  );
}
