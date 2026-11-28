const { chromium } = require('playwright')
const fs = require('fs')

const OUT = process.env.TEMP + '\\maison-review'
fs.mkdirSync(OUT, { recursive: true })

const sections = ['top', 'about', 'menu', 'signatures', 'gallery', 'testimonials', 'contact']

async function settle(page) {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.6)
    const height = () => document.documentElement.scrollHeight
    for (let y = 0; y < height(); y += step) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 90))
    }
    window.scrollTo(0, height())
    await new Promise((r) => setTimeout(r, 400))
    window.scrollTo(0, 0)
    await new Promise((r) => setTimeout(r, 200))
  })
  await page.waitForTimeout(900)
}

;(async () => {
  const browser = await chromium.launch()
  const errors = []

  for (const vp of [
    { name: 'desktop', width: 1440, height: 900 },
    { name: 'tablet', width: 834, height: 1112 },
    { name: 'mobile', width: 390, height: 844 },
  ]) {
    const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } })
    const page = await context.newPage()
    page.on('console', (m) => m.type() === 'error' && errors.push(`[${vp.name}] ${m.text()}`))
    page.on('pageerror', (e) => errors.push(`[${vp.name}] pageerror ${e.message}`))

    await page.goto('http://localhost:4319/', { waitUntil: 'networkidle' })
    await settle(page)
    await page.addStyleTag({ content: 'header, a[aria-label^="Enquire on WhatsApp (opens"] { display: none !important; }' })

    for (const id of sections) {
      const el = page.locator('#' + id)
      if ((await el.count()) === 0) continue
      await el.scrollIntoViewIfNeeded()
      await page.waitForTimeout(400)
      await el.screenshot({ path: `${OUT}\\${vp.name}-${id}.png` })
    }

    await context.close()
  }

  console.log('ERRORS:', errors.length ? '\n' + errors.join('\n') : 'none')
  console.log('OUT:', OUT)
  await browser.close()
})()
