import { logout, verifyRequestOrigin } from '@netlify/identity';

export default async (req) => {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } });
  try {
    verifyRequestOrigin(req);
    await logout();
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: 'Uitloggen is niet gelukt.' }, { status: 400 });
  }
};
