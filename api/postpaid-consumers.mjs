import { fetchPostpaidConsumers } from '../backend/nbpdcl-api.mjs';

export default async function handler(request, response) {
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Cache-Control', 'no-store');

  if (request.method === 'OPTIONS') {
    response.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    response.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    response.status(204).end();
    return;
  }

  if (request.method !== 'GET') {
    response.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    response.status(200).json(await fetchPostpaidConsumers());
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to retrieve data.';
    response.status(502).json({ error: message });
  }
}
