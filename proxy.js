// Chuyển hướng 301 từ địa chỉ Joomla cũ sang địa chỉ mới để giữ thứ hạng Google.
import { NextResponse } from 'next/server';
import map from './content/url-cu.json';

export function proxy(req) {
  const { pathname, searchParams } = req.nextUrl;
  const id = (searchParams.get('id') || '').split(':')[0];
  let to = '/';
  if (pathname === '/index.php') {
    const view = searchParams.get('view');
    if (view === 'article' && map.articles[id]) to = `/bai-viet/${map.articles[id]}`;
    if (view === 'category' && map.categories[id]) to = `/chuyen-muc/${map.categories[id]}`;
  } else if (map.articles[pathname]) to = `/bai-viet/${map.articles[pathname]}`;
  else {
    const name = pathname.split('/').pop().replace('.html', '');
    if (map.paths.includes(`/bai-viet/${name}`)) to = `/bai-viet/${name}`;
    else if (map.paths.includes(`/chuyen-muc/${name}`)) to = `/chuyen-muc/${name}`;
  }
  return NextResponse.redirect(new URL(to, req.url), 301);
}
export const config = { matcher: ['/index.php', '/:path*.html'] };
