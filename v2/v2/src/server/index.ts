import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { Readable } from 'node:stream';

const PUBLIC = join(__dirname, 'public');
const PORT = Number(process.env.PORT) || 3000;

// Hanya berkas ini yang disajikan, sehingga tidak ada celah path traversal.
const FILES: Record<string, [string, string]> = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/index.html': ['index.html', 'text/html; charset=utf-8'],
  '/lfg.js': ['lfg.js', 'text/javascript; charset=utf-8'],
};

// Padanan Worker.js: meneruskan unduhan file Telegram tanpa menyimpan apa pun.
const TG_FILE = /^\/file\/bot\d+:[\w-]+\/[\w/.-]+$/;

createServer(async (req, res) => {
  const path = (req.url ?? '/').split('?')[0];
  try {
    if (req.method === 'GET' && Object.hasOwn(FILES, path)) {
      const [name, type] = FILES[path];
      const body = await readFile(join(PUBLIC, name));
      res.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-cache' }).end(body);
      return;
    }
    if (req.method === 'GET' && TG_FILE.test(path) && !path.includes('..')) {
      const r = await fetch('https://api.telegram.org' + path);
      res.writeHead(r.status, {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': r.headers.get('content-type') || 'application/octet-stream',
        'Cache-Control': 'no-store',
      });
      if (r.body) Readable.fromWeb(r.body as any).on('error', () => res.destroy()).pipe(res);
      else res.end();
      return;
    }
    res.writeHead(404, { 'Access-Control-Allow-Origin': '*' }).end('Tidak ditemukan');
  } catch {
    // Jangan mencatat path: URL Telegram memuat token bot.
    if (!res.headersSent) res.writeHead(502);
    res.end('Gagal memproses permintaan');
  }
}).listen(PORT, () => console.log(`FRSIS berjalan di http://localhost:${PORT}`));
