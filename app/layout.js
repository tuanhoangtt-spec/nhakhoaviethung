import '@fontsource/be-vietnam-pro/400.css';
import '@fontsource/be-vietnam-pro/600.css';
import '@fontsource/be-vietnam-pro/700.css';
import '@/styles/globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SITE } from '@/js/site';
import { jsonLd } from '@/js/seo';

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'Nha khoa Việt Hưng: răng sứ, implant, chỉnh nha tại TP. HCM', template: `%s | ${SITE.name}` },
  description: SITE.description,
};

export default function Layout({ children }) {
  return (
    <html lang="vi">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({
          '@context': 'https://schema.org', '@type': 'Dentist', name: SITE.name, url: SITE.url,
          telephone: '+84919777115', email: SITE.email,
          address: { '@type': 'PostalAddress', streetAddress: '17-19 Lê Văn Việt, Phường Tăng Nhơn Phú', addressLocality: 'TP. Hồ Chí Minh', addressCountry: 'VN' },
          openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'], opens: '08:00', closes: '18:00' },
        })} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
