
export default {
  async fetch(request) {
    const path = new URL(request.url).pathname;
    const cors = { 'Access-Control-Allow-Origin': '*' };
    if (request.method !== 'GET' || !/^\/file\/bot\d+:[\w-]+\/[\w\/.-]+$/.test(path) || path.includes('..'))
      return new Response('Tidak ditemukan', { status: 404, headers: cors });
    const r = await fetch('https://api.telegram.org' + path);
    return new Response(r.body, {
      status: r.status,
      headers: { ...cors, 'Content-Type': r.headers.get('Content-Type') || 'application/octet-stream', 'Cache-Control': 'no-store' }
    });
  }
};
