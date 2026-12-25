import Link from 'next/link';
import Card from '@/components/Card';
import { SITE, SERVICES, tel } from '@/js/site';
import { getCategory, inCategory, categoryImage } from '@/js/content';
import { meta } from '@/js/seo';

export const metadata = meta({ path: '/' });

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap split">
          <div>
            <h1>Nụ cười tự tin cho cả gia đình bạn</h1>
            <p>Răng sứ thẩm mỹ, chỉnh hình răng, cấy ghép implant và chăm sóc răng miệng tại {SITE.address}.</p>
            <p className="actions"><a className="call" href={tel(SITE.phones[0])}>Gọi đặt hẹn</a><Link className="ghost" href="/bang-gia">Xem bảng giá</Link></p>
          </div>
          <img className="hero-img" src="/images/chuyen-muc/tay-trang-rang.jpg" alt="Nụ cười răng trắng" />
        </div>
      </section>
      <div className="wrap page">
        <section className="doctor">
          <div className="photo"><img src="/images/stories/phamviethung.jpg" alt="Bác sĩ Phạm Việt Hưng" /></div>
          <div>
            <h2>Bác sĩ Phạm Việt Hưng</h2>
            <p className="role">Giám đốc, bác sĩ phụ trách chuyên môn</p>
            <p>Bác sĩ được đào tạo chính quy 6 năm tại Khoa Răng Hàm Mặt, Đại học Y Dược TP. Hồ Chí Minh. Cùng đội ngũ Nha khoa Việt Hưng, bác sĩ thường xuyên cập nhật kiến thức qua các hội nghị khoa học và chương trình đào tạo liên tục.</p>
            <p>Chứng chỉ hành nghề số {SITE.certificate}.</p>
            <p><Link href="/gioi-thieu">Đọc thêm về phòng khám</Link></p>
          </div>
        </section>
        <section><h2>Dịch vụ nha khoa</h2>
          <ul className="services">{SERVICES.map(getCategory).filter(Boolean).map((c) =>
            <li key={c.slug}><Link href={`/chuyen-muc/${c.slug}`}><img src={categoryImage(c.slug)} alt="" loading="lazy" /><span>{c.name}</span></Link></li>)}</ul>
        </section>
        {['cham-soc-rang-mieng', 'nha-khoa-tre-em'].map(getCategory).filter(Boolean).map((c) =>
          <section key={c.slug}><h2><Link href={`/chuyen-muc/${c.slug}`}>{c.name}</Link></h2>
            <div className="grid">{inCategory(c.slug).slice(0, 3).map((a) => <Card key={a.slug} a={a} />)}</div></section>)}
      </div>
    </>
  );
}
