import { rm } from 'node:fs/promises'
import { dts } from 'bun-plugin-dtsx'

await rm('./dist', { recursive: true, force: true })

await Bun.build({
  minify: true,
  splitting: true,
  entrypoints: [
    'src/index.ts',
    'src/drivers/memory.ts',
    'src/drivers/memory-lru.ts',
    'src/drivers/redis.ts',
  ],
  outdir: './dist',
  target: 'bun',
  external: ['bunfig', '@stacksjs/clapp', 'clone'],
  plugins: [dts()],
})

// The CLI the `bin` field points at. Nothing built it, so `dist/bin/cli.js`
// has never existed and every install logged a failed bin link — the command
// was declared and unavailable.
await Bun.build({
  minify: true,
  entrypoints: ['bin/cli.ts'],
  outdir: './dist/bin',
  target: 'bun',
  external: ['bunfig', '@stacksjs/clapp', 'clone'],
})
