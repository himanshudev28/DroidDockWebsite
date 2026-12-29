/* Runs after `vite build`. Puts each page's real text into its HTML, so
   search engines and link previews can read it without running JavaScript,
   then writes sitemap.xml. Fails the build if a page comes out empty. */
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const ORIGIN = process.env.SITE_ORIGIN ?? 'https://himanshudev28.github.io'
const SSR = resolve('dist-ssr')
const { files, base, render } = await import(pathToFileURL(resolve(SSR, 'prerender.js')).href)

const SLOT = '<div id="root"></div>'
for (const file of files) {
  const out = resolve('dist', file)
  const shell = readFileSync(out, 'utf8')
  if (!shell.includes(SLOT)) throw new Error(`${file}: empty #root not found`)
  const body = render(file)
  if (!body.includes('<h1')) throw new Error(`${file}: prerendered page has no <h1>`)
  writeFileSync(out, shell.replace(SLOT, () => `<div id="root">${body}</div>`))
  console.log('prerendered', file, `${Math.round(body.length / 1024)} KB`)
}

const urls = files
  .filter((f) => f !== '404.html')
  .map((f) => `  <url><loc>${ORIGIN}${base}${f.replace(/index\.html$/, '')}</loc></url>`)
writeFileSync(
  resolve('dist/sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
)
rmSync(SSR, { recursive: true, force: true })
console.log('wrote sitemap.xml')
