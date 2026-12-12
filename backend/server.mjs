import { createServer } from 'node:http';
import { fetchAccountResponses } from './nbpdcl-api.mjs';

const port = Number(process.env.PORT ?? 3001);

const server = createServer(async (request, response) => {
  response.setHeader('Access-Control-Allow-Origin', '*');

  if (request.method === 'OPTIONS') {
    response.writeHead(204, {
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '600'
    });
    response.end();
    return;
  }

  if (request.method !== 'GET' || request.url !== '/api/consumers') {
    response.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
    response.end(JSON.stringify({ error: 'Not found' }));
    return;
  }

  try {
    const results = await fetchAccountResponses();
    response.writeHead(200, {
      'Cache-Control': 'no-store',
      'Content-Type': 'application/json; charset=utf-8'
    });
    response.end(JSON.stringify(results));
  } catch {
    response.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8' });
    response.end(JSON.stringify({ error: 'Unable to retrieve account data.' }));
  }
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Electric bill backend listening on http://127.0.0.1:${port}`);
});