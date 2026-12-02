import { randomUUID } from 'node:crypto';
import { getStore } from '@netlify/blobs';
import { verifyRequestOrigin } from '@netlify/identity';
import { requireAdmin, methodNotAllowed } from '../lib/auth.mjs';

const MAX_BYTES = 5 * 1024 * 1024;

export default async (req) => {
  if (req.method !== 'POST') return methodNotAllowed('POST');
  try { verifyRequestOrigin(req); } catch { return Response.json({ error: 'Ongeldige aanvraag.' }, { status: 403 }); }
  const auth = await requireAdmin();
  if (auth.response) return auth.response;
  const length = Number(req.headers.get('content-length') || 0);
  if (length > MAX_BYTES + 64_000) return Response.json({ error: 'De foto is te groot (maximaal 5 MB).' }, { status: 413 });
  let form;
  try { form = await req.formData(); } catch { return Response.json({ error: 'Ongeldige upload.' }, { status: 400 }); }
  const file = form.get('photo');
  if (!(file instanceof File) || file.size < 4 || file.size > MAX_BYTES) return Response.json({ error: 'Kies een JPEG-foto van maximaal 5 MB.' }, { status: 400 });
  if (file.type !== 'image/jpeg') return Response.json({ error: 'Upload een JPEG-foto.' }, { status: 415 });
  const bytes = new Uint8Array(await file.arrayBuffer());
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes.at(-2) !== 0xff || bytes.at(-1) !== 0xd9) {
    return Response.json({ error: 'Dit bestand is geen geldige JPEG-foto.' }, { status: 415 });
  }
  const id = randomUUID();
  const name = file.name.replace(/[\r\n]/g, '').slice(0, 180) || 'sportfoto.jpg';
  const store = getStore({ name: 'portfolio-photos', consistency: 'strong' });
  await store.set(`photo/${id}`, new Blob([bytes], { type: 'image/jpeg' }), { metadata: { name, uploadedBy: auth.user.email || '' } });
  return Response.json({ ok: true, id, name }, { status: 201 });
};
