import { fetchPostpaidConsumers } from '../nbpdcl-api.mjs';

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
    if (request.method !== 'GET' || url.pathname !== '/api/postpaid-consumers') {
      return Response.json({ error: 'Not found' }, { status: 404, headers });
    }

    try {
      const data = await fetchPostpaidConsumers();
      return Response.json(data, { headers });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to retrieve data.';
      return Response.json(
        { error: message },
        { status: 502, headers }
      );
    }
  }
};
