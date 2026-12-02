import { build } from 'esbuild';

await build({
  entryPoints: ['admin.js'],
  bundle: true,
  minify: true,
  format: 'esm',
  platform: 'browser',
  target: 'es2022',
  outfile: 'admin.bundle.js'
});
