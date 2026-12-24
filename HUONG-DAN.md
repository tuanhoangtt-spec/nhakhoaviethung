# Website Nha khoa Việt Hưng (Next.js)

## Các thư mục
- content/  : nội dung bài viết (mỗi chuyên mục một file JSON)
- public/   : hình ảnh
- styles/   : CSS
- js/       : mã xử lý; thông tin phòng khám nằm ở js/site.js
- app/, components/ : các trang và khối giao diện

## Bước 1: Đưa lên Vercel (miễn phí, làm trên trình duyệt)
1. Tạo tài khoản github.com, tạo repository mới.
2. Bấm "uploading an existing file", kéo TOÀN BỘ nội dung bên trong thư mục này vào, bấm Commit.
   GitHub chỉ nhận 100 file mỗi lần, nên thư mục public/images (917 ảnh) phải tải thành nhiều đợt, giữ đúng thư mục.
   Nếu thấy quá lâu, dùng GitHub Desktop (miễn phí, phải cài) để đẩy một lần.
3. Vào vercel.com, đăng nhập bằng GitHub, Add New > Project, chọn repository, bấm Deploy.
4. Kiểm tra bản *.vercel.app, sau đó mới trỏ tên miền trong Settings > Domains.
   Nếu dùng tên miền khác, thêm biến SITE_URL (ví dụ https://tenmien.vn).

## Bước 2: Sau khi chạy tên miền thật
Gửi https://ten-mien/sitemap.xml trong Google Search Console.
