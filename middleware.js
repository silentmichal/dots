import { next } from '@vercel/functions';
import { createHash, timingSafeEqual } from 'node:crypto';

export const config = { runtime: 'nodejs' };

function equal(a, b) {
  const hash = value => createHash('sha256').update(value, 'utf8').digest();
  return timingSafeEqual(hash(a), hash(b));
}

export default function middleware(request) {
  const password = process.env.APP_PASSWORD;
  const headers = { 'Cache-Control': 'private, no-store', 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex, nofollow' };
  if (!password) return new Response('Dostęp jest niedostępny. Skontaktuj się z administratorem.', { status: 503, headers });
  const auth = request.headers.get('authorization') || '';
  if (/^Basic /i.test(auth)) {
    try {
      const credentials = Buffer.from(auth.slice(6), 'base64').toString('utf8');
      const separator = credentials.indexOf(':');
      if (separator >= 0 && equal(credentials.slice(separator + 1), password)) {
        return next({ headers: { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow' } });
      }
    } catch { /* malformed credentials are rejected */ }
  }
  return new Response('Wymagane hasło. Wpisz dowolną nazwę użytkownika i hasło dostępu.', {
    status: 401,
    headers: { ...headers, 'WWW-Authenticate': 'Basic realm="Dots", charset="UTF-8"' }
  });
}
