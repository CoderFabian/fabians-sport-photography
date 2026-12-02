import { getUser } from '@netlify/identity';

export default async (req) => {
  if (req.method !== 'GET') return new Response('Method not allowed', { status: 405, headers: { Allow: 'GET' } });
  const user = await getUser();
  if (!user) return Response.json({ authenticated: false }, { status: 200, headers: { 'Cache-Control': 'no-store' } });
  return Response.json({ authenticated: true, isAdmin: Array.isArray(user.roles) && user.roles.includes('admin'), email: user.email }, { headers: { 'Cache-Control': 'no-store' } });
};
