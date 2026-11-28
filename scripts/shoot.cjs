const { chromium } = require('playwright')
const fs = require('fs')

const OUT = process.env.TEMP + '\\maison-shots'
fs.mkdirSync(OUT, { recursive: true })

const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'tablet', width: 834, height: 1112 },
  { name: 'mobile', width: 390, height: 844 },
]

;(async () => {
  const browser = await chromium.launch()
  const errors = []

  for (const vp of viewports) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 1,
    })
    const page = await context.newPage()
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`[${vp.name}] console: ${msg.text()}`)
    })
    page.on('pageerror', (err) => errors.push(`[${vp.name}] pageerror: ${err.message}`))
    page.on('requestfailed', (req) => {
      errors.push(`[${vp.name}] requestfailed: ${req.url()} ${req.failure()?.errorText}`)
    })

    await page.goto('http://localhost:4319/', { waitUntil: 'networkidle' })
    // trigger reveal animations + lazy images
    await page.evaluate(async () => {
      const step = window.innerHeight * 0.75
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y)
        await new Promise((r) => setTimeout(r, 120))
      }
      window.scrollTo(0, 0)
    })
    await page.waitForTimeout(1200)

    await page.screenshot({ path: `${OUT}\\${vp.name}-full.png`, fullPage: true })
    await context.close()
  }

  console.log('ERRORS:', errors.length ? '\n' + errors.join('\n') : 'none')
  console.log('SHOTS:', OUT)
  await browser.close()
})()
