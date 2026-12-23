const esbuild = require('esbuild');

try {
  esbuild.buildSync({
    entryPoints: ['server.ts'],
    bundle: true,
    platform: 'node',
    format: 'cjs',
    packages: 'external',
    outfile: 'dist/server.cjs',
  });
  console.log('Successfully built dist/server.cjs');
} catch (err) {
  console.error('Failed to bundle server.ts:', err);
  process.exit(1);
}
