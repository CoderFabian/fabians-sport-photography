import { getStore } from '@netlify/blobs';

export default async (req) => {
  if (req.method !== 'GET') return new Response('Method not allowed', { status: 405, headers: { Allow: 'GET' } });
  const store = getStore({ name: 'portfolio-photos', consistency: 'strong' });
  const { blobs } = await store.list({ prefix: 'photo/' });
  const images = blobs.map(({ key, metadata = {} }) => ({
    id: key.slice('photo/'.length),
    name: metadata.name || 'Sportfoto',
    url: `/.netlify/functions/photo?id=${encodeURIComponent(key.slice('photo/'.length))}`
  }));
  return Response.json({ images }, { headers: { 'Cache-Control': 'public, max-age=30' } });
};
