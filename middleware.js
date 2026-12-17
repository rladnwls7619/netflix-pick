export default function middleware(request) {
  const url = new URL(request.url);
  if (url.hostname === 'netflix-pick.vercel.app') {
    url.protocol = 'https:';
    url.hostname = 'thepicklist.vercel.app';
    return Response.redirect(url.toString(), 308);
  }
}

export const config = {
  matcher: '/:path*',
};
