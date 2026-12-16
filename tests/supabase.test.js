const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { existsSync } = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const port = 4198;
const base = `http://localhost:${port}`;
const chrome = process.env.CHROME_PATH || [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  path.join(process.env.LOCALAPPDATA || '', 'ms-playwright', 'chromium-1255', 'chrome-win64', 'chrome.exe')
].find(existsSync);
async function main() {
  const server = spawn(process.execPath, ['server.js'], { env: { ...process.env, PORT: String(port) }, stdio: 'ignore' });
  let browser;
  try {
    for (let i = 0; i < 50; i++) {
      try { if ((await fetch(base)).ok) break; } catch {}
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    browser = await chromium.launch(chrome ? { executablePath: chrome } : {});
    const page = await (await browser.newContext({ viewport: { width: 800, height: 600 } })).newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(base + '/supabase/test.html');
    await page.waitForFunction(
      () => document.querySelector('[data-test-status]')?.dataset.testStatus !== 'pending',
      null,
      { timeout: 20000 }
    );
    const status = await page.locator('[data-test-status]').getAttribute('data-test-status');
    const details = await page.locator('#details').textContent();
    assert.equal(status, 'ok', 'Conexão com o Supabase falhou: ' + details);
    assert.equal(await page.evaluate(() => typeof window.supabaseClient?.auth?.getSession), 'function');
    assert.deepEqual(errors, []);
    console.log('Supabase: cliente inicializado e conexão OK.');
  } finally { await browser?.close(); server.kill(); }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
