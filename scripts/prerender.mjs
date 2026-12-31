import { build } from 'vite'
import { readFile, writeFile, readdir } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'

// Render the same React tree at build time so the home page can paint before JS loads.
const outDir = 'node_modules/.cache/portfolio-ssr'
await build({
  logLevel: 'error',
  build: {
    ssr: 'src/prerender.tsx',
    outDir,
    emptyOutDir: true,
    copyPublicDir: false,
    rollupOptions: { output: { entryFileNames: '[name].mjs' } },
  },
  ssr: { noExternal: ['gsap', 'lenis'] },
})
const { render } = await import(pathToFileURL(outDir + '/prerender.mjs').href)
const assets = await readdir('dist/assets')
const font = assets.find((name) => name.startsWith('geist-latin-wght-normal-'))
const css = assets.find((name) => name.endsWith('.css'))
const template = await readFile('dist/index.html', 'utf8')
const assetPrefix = template.match(/(?:src|href)="([^"]*\/assets\/)[^"/]+"/)?.[1]
const styles = await readFile('dist/assets/' + css, 'utf8')
const origin = process.env.VITE_SITE_URL && new URL(process.env.VITE_SITE_URL).origin
if (!font || !css || !assetPrefix || !template.includes('<div id="root"></div>')) {
  throw new Error('Missing application shell, font or stylesheet')
}
const html = template
  .replace('<div id="root"></div>', () => '<div id="root">' + render() + '</div>')
  .replace(/<link rel="stylesheet"[^>]+>/, () => '<style>' + styles + '</style>')
  .replace(
    '<link rel="icon"',
    '<link rel="preload" as="font" href="' +
      assetPrefix +
      font +
      '" type="font/woff2" crossorigin />\n    <link rel="icon"',
  )
  .replace(
    /(<meta property="og:image" content=")(https:\/\/[^/"]+)/,
    (_, prefix, fallback) => prefix + (origin || fallback),
  )

await writeFile('dist/index.html', html)
