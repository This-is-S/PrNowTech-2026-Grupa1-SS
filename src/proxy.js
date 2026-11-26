import { auth } from '@/auth';

export default auth((request) => {
  if (!request.auth) {
    const url = new URL('/logowanie', request.nextUrl.origin);
    return Response.redirect(url);
  }
});

// proxy działa tylko dla ścieżek pasujących do matchera
export const config = {
  matcher: ['/panel/:path*', '/zadania/:path*'],
};