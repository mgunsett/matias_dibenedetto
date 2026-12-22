// Genera la imagen para redes y los íconos PNG del sitio en public/.
// Uso: node scripts/og/generar.mjs (requiere Playwright: npm i --no-save playwright && npx playwright install chromium)
import { createRequire } from 'module'
import { readFileSync, writeFileSync } from 'fs'
import { fileURLToPath, pathToFileURL } from 'url'
import path from 'path'

const { chromium } = createRequire(import.meta.url)('playwright')
const here = path.dirname(fileURLToPath(import.meta.url))
const pub = path.resolve(here, '../../public')

const browser = await chromium.launch()

const og = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await og.goto(pathToFileURL(path.join(here, 'og.html')).href, { waitUntil: 'load' })
await og.evaluate(() => document.fonts.ready)
const fonts = await og.evaluate(() => [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family).join())
if (!fonts.includes('Dela Gothic One') || !fonts.includes('Barlow Condensed')) throw new Error('No cargaron las fuentes de la imagen OG')
await og.screenshot({ path: path.join(pub, 'og-matias-di-benedetto.jpg'), type: 'jpeg', quality: 88 })

// Íconos a partir de favicon.svg, sobre el fondo del sitio
const svg = readFileSync(path.join(pub, 'favicon.svg'), 'utf8')
async function icon(size, scale) {
  const page = await browser.newPage({ viewport: { width: size, height: size } })
  await page.setContent(`<style>*{margin:0}body{height:100vh;background:#211F1E;display:grid;place-items:center}svg{width:${size * scale}px;height:${size * scale}px;display:block}</style>${svg}`)
  const png = await page.screenshot()
  await page.close()
  return png
}
writeFileSync(path.join(pub, 'apple-touch-icon.png'), await icon(180, 1))
writeFileSync(path.join(pub, 'icon-192.png'), await icon(192, 1))
writeFileSync(path.join(pub, 'icon-512.png'), await icon(512, 1))
writeFileSync(path.join(pub, 'icon-maskable-512.png'), await icon(512, 0.85))

// favicon.ico: contenedor ICO con un PNG de 48 px
const png = await icon(48, 1)
const head = Buffer.alloc(22)
head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4)
head[6] = 48; head[7] = 48
head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12)
head.writeUInt32LE(png.length, 14); head.writeUInt32LE(22, 18)
writeFileSync(path.join(pub, 'favicon.ico'), Buffer.concat([head, png]))

await browser.close()
