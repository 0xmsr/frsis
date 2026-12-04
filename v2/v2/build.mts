import { build } from 'esbuild';
import { cp, mkdir, rm } from 'node:fs/promises';

await rm('dist', { recursive: true, force: true });
await mkdir('dist/public', { recursive: true });
await cp('public', 'dist/public', { recursive: true });
await build({ entryPoints: ['src/client/main.ts'], outfile: 'dist/public/lfg.js', bundle: true, format: 'iife', jsx: 'automatic', minify: true, define: { 'process.env.NODE_ENV': '"production"' }, target: 'es2020', charset: 'utf8', banner: { js: '// copyright 0xmsr' } });
await build({ entryPoints: ['src/server/index.ts'], outfile: 'dist/server.js', bundle: true, platform: 'node', format: 'cjs', target: 'node18' });
console.log('Selesai: dist/');
