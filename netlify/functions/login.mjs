import { login, verifyRequestOrigin } from '@netlify/identity';

export default async (req) => {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } });
  try {
    verifyRequestOrigin(req);
    const { email, password } = await req.json();
    if (typeof email !== 'string' || typeof password !== 'string' || email.length > 254 || password.length > 1024) {
      return Response.json({ error: 'Vul je e-mailadres en wachtwoord in.' }, { status: 400 });
    }
    await login(email, password);
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: 'Inloggen is niet gelukt. Controleer je gegevens.' }, { status: 401 });
  }
};
