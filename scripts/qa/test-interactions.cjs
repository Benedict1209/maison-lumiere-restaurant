const { chromium } = require('playwright')
const fs = require('fs')

const OUT = process.env.TEMP + '\\maison-review'
fs.mkdirSync(OUT, { recursive: true })

;(async () => {
  const browser = await chromium.launch()
  const results = []
  const ok = (name, pass, extra = '') => results.push(`${pass ? 'PASS' : 'FAIL'} ${name}${extra ? ' — ' + extra : ''}`)

  // ---------- desktop interactions ----------
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  const popups = []
  page.on('popup', (p) => popups.push(p))
  await page.goto('http://localhost:4319/', { waitUntil: 'networkidle' })

  // skip link
  await page.keyboard.press('Tab')
  const firstFocus = await page.evaluate(() => document.activeElement?.textContent?.trim())
  ok('skip link is first focusable', firstFocus === 'Skip to content', firstFocus)

  // menu tabs
  await page.getByRole('button', { name: 'Plates', exact: true }).click()
  await page.waitForTimeout(500)
  const platesText = await page.locator('#menu ul li h3').first().textContent()
  ok('menu tab switches content', platesText?.includes('Steak frites'), platesText)
  ok('menu aria-pressed updates', (await page.getByRole('button', { name: 'Plates', exact: true }).getAttribute('aria-pressed')) === 'true')

  // gallery lightbox
  await page.locator('#gallery button[aria-haspopup="dialog"]').first().click()
  await page.waitForTimeout(600)
  const dialogOpen = await page.evaluate(() => document.querySelector('dialog.lightbox')?.hasAttribute('open'))
  ok('lightbox opens', Boolean(dialogOpen))
  await page.keyboard.press('ArrowRight')
  await page.waitForTimeout(400)
  const counter = await page.locator('dialog.lightbox p').first().textContent()
  ok('lightbox arrow navigation', counter?.trim().startsWith('2'), counter?.trim())
  await page.screenshot({ path: `${OUT}\\lightbox.png` })
  await page.keyboard.press('Escape')
  await page.waitForTimeout(500)
  const dialogClosed = await page.evaluate(() => document.querySelector('dialog.lightbox')?.hasAttribute('open'))
  ok('lightbox closes on Escape', !dialogClosed)

  // contact form validation
  await page.locator('#contact').scrollIntoViewIfNeeded()
  await page.getByRole('button', { name: 'Open WhatsApp enquiry' }).click()
  await page.waitForTimeout(400)
  const nameError = await page.locator('#enquiry-name-error').textContent().catch(() => null)
  ok('form blocks empty submit', Boolean(nameError), nameError ?? 'no error shown')

  // form success path
  await page.fill('#enquiry-name', 'Test Guest')
  await page.fill('#enquiry-date', '2026-12-24')
  const popupPromise = page.waitForEvent('popup', { timeout: 5000 }).catch(() => null)
  await page.getByRole('button', { name: 'Open WhatsApp enquiry' }).click()
  const popup = await popupPromise
  await page.waitForTimeout(800)
  const status = await page.getByRole('status').textContent().catch(() => null)
  ok('form hands off to WhatsApp', Boolean(status), status?.slice(0, 60))
  const popupUrl = popup ? popup.url() : ''
  const parsed = popupUrl ? new URL(popupUrl) : null
  ok(
    'WhatsApp link target correct',
    Boolean(
      parsed &&
        /(^|\.)(wa\.me|whatsapp\.com)$/.test(parsed.hostname) &&
        parsed.searchParams.get('phone') === '12025550123',
    ),
    popupUrl.slice(0, 100) || 'no popup captured',
  )
  const message = parsed?.searchParams.get('text') ?? ''
  ok(
    'WhatsApp message includes form details',
    message.includes('Test Guest') && message.includes('Dec 24'),
    message.replace(/\n/g, ' | ').slice(0, 120),
  )
  await page.screenshot({ path: `${OUT}\\form-success.png` })

  await page.close()

  // ---------- mobile nav ----------
  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } })
  await mobile.goto('http://localhost:4319/', { waitUntil: 'networkidle' })
  await mobile.getByRole('button', { name: 'Open menu' }).click()
  await mobile.waitForTimeout(600)
  const navOpen = await mobile.evaluate(() => document.querySelector('#mobile-menu')?.hasAttribute('open'))
  ok('mobile menu opens', Boolean(navOpen))
  await mobile.screenshot({ path: `${OUT}\\mobile-menu-open.png` })
  await mobile.locator('#mobile-menu a[href="#menu"]').click()
  await mobile.waitForTimeout(700)
  const navClosed = await mobile.evaluate(() => document.querySelector('#mobile-menu')?.hasAttribute('open'))
  ok('mobile menu closes after nav', !navClosed)
  await mobile.waitForTimeout(600)
  const menuTop = await mobile.evaluate(() => document.getElementById('menu')?.getBoundingClientRect().top ?? -1)
  ok('anchor respects fixed header', menuTop > 40, `menu top = ${Math.round(menuTop)}px`)
  await mobile.close()

  await browser.close()
  console.log(results.join('\n'))
})()
