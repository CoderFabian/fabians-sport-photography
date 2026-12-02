import { getStore } from '@netlify/blobs';
import { verifyRequestOrigin } from '@netlify/identity';
import { requireAdmin, methodNotAllowed } from '../lib/auth.mjs';

export default async (req) => {
  if (req.method !== 'DELETE') return methodNotAllowed('DELETE');
  try { verifyRequestOrigin(req); } catch { return Response.json({ error: 'Ongeldige aanvraag.' }, { status: 403 }); }
  const auth = await requireAdmin();
  if (auth.response) return auth.response;
  const id = new URL(req.url).searchParams.get('id');
  if (!id || !/^[a-f0-9-]{36}$/i.test(id)) return Response.json({ error: 'Ongeldige foto.' }, { status: 400 });
  const store = getStore({ name: 'portfolio-photos', consistency: 'strong' });
  await store.delete(`photo/${id}`);
  return Response.json({ ok: true });
};
