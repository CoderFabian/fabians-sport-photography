import { getUser } from '@netlify/identity';

export async function requireAdmin() {
  const user = await getUser();
  if (!user) return { response: Response.json({ error: 'Log eerst in.' }, { status: 401 }) };
  if (!Array.isArray(user.roles) || !user.roles.includes('admin')) {
    return { response: Response.json({ error: 'Geen beheerrechten.' }, { status: 403 }) };
  }
  return { user };
}

export function methodNotAllowed(allowed) {
  return new Response('Method not allowed', { status: 405, headers: { Allow: allowed } });
}
