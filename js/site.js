// Thông tin phòng khám: sửa tại đây, toàn website tự cập nhật.
export const SITE = {
  url: process.env.SITE_URL || 'https://www.nhakhoaviethung.com.vn',
  name: 'Nha khoa Việt Hưng',
  slogan: 'Mang đến cho bạn sự tự tin',
  description: 'Nha khoa Việt Hưng tại 17-19 Lê Văn Việt, TP. HCM: răng sứ thẩm mỹ, chỉnh hình răng, cấy ghép implant, tẩy trắng, điều trị nha chu. Gọi 0919 777 115.',
  address: '17-19 Lê Văn Việt, Phường Tăng Nhơn Phú, TP. HCM',
  phones: ['0919 777 115', '091 874 2222', '088 6868 911'],
  landline: '(028) 38960998',
  email: 'viethung@nhakhoathammy.com.vn',
  license: '02540/HCM-GPHĐ',
  certificate: '001942',
  doctor: 'BS. Phạm Việt Hưng',
  hours: 'Thứ hai đến thứ bảy, 8:00 - 18:00. Chủ nhật nghỉ.',
};
export const tel = (p) => 'tel:' + p.replace(/\D/g, '');
export const MENU = [
  ['/', 'Trang chủ'], ['/gioi-thieu', 'Giới thiệu'], ['/bang-gia', 'Bảng giá'],
  ['/uu-dai', 'Ưu đãi'], ['/lien-he', 'Liên hệ'],
];
export const SERVICES = ['cay-ghep-rang', 'chinh-hinh-rang-ham-mat', 'phuc-hinh-rang', 'tay-trang-rang', 'tram-rang', 'nho-rang-va-tieu-phau-rang', 'benh-nha-chu', 'nha-khoa-tre-em'];
