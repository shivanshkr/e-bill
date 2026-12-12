import { fetchAccountResponses } from '../nbpdcl-api.mjs';

export default {
  async fetch(request) {
    const headers = new Headers({
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'no-store'
    });

    if (request.method === 'OPTIONS') {
      headers.set('Access-Control-Allow-Methods', 'GET, OPTIONS');
      headers.set('Access-Control-Allow-Headers', 'Content-Type');
      headers.set('Access-Control-Max-Age', '600');
      return new Response(null, { status: 204, headers });
    }

    const url = new URL(request.url);
    if (request.method !== 'GET' || url.pathname !== '/api/consumers') {
      return Response.json({ error: 'Not found' }, { status: 404, headers });
    }

    try {
      const results = await fetchAccountResponses();
      return Response.json(results, { headers });
    } catch {
      return Response.json(
        { error: 'Unable to retrieve account data.' },
        { status: 502, headers }
      );
    }
  }
};