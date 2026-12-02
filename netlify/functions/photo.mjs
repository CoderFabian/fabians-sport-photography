import { getStore } from '@netlify/blobs';

export default async (req) => {
  if (req.method !== 'GET') return new Response('Method not allowed', { status: 405, headers: { Allow: 'GET' } });
  const id = new URL(req.url).searchParams.get('id');
  if (!id || !/^[a-f0-9-]{36}$/i.test(id)) return new Response('Not found', { status: 404 });
  const store = getStore({ name: 'portfolio-photos' });
  const result = await store.getWithMetadata(`photo/${id}`, { type: 'blob', consistency: 'strong' });
  if (!result?.data) return new Response('Not found', { status: 404 });
  const { data: blob, metadata = {} } = result;
  return new Response(blob, { headers: {
    'Content-Type': 'image/jpeg', 'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'public, max-age=31536000, immutable',
    'Content-Disposition': `inline; filename="${(metadata.name || 'sportfoto.jpg').replace(/["\\\r\n]/g, '')}"`
  } });
};
