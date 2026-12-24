import Link from 'next/link';
export default function NotFound() {
  return <div className="wrap page"><h1>Không tìm thấy trang</h1><p>Địa chỉ này không còn. <Link href="/">Về trang chủ</Link></p></div>;
}
