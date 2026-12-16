const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { existsSync } = require('node:fs');
const { chromium } = require('playwright');

const port = 4173;
const base = `http://localhost:${port}`;
const route = '/#/adsmanager/manage/campaigns?act=1742493343525783&nav_source=fb4b&treenav=true';
const chrome = process.env.CHROME_PATH || [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'
].find(existsSync);

async function waitForServer() {
  for (let attempt = 0; attempt < 50; attempt++) {
    try { if ((await fetch(base)).ok) return; } catch {}
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error('Servidor de teste indisponível');
}

async function testLocalWorkflows(browser) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  try {
    await page.goto(base + route);
    await page.getByRole('button', { name: 'Criar anúncio' }).click();
    await page.getByRole('button', { name: 'Leads', exact: true }).click();
    await page.getByRole('button', { name: 'Continuar' }).click();
    const editor = page.getByRole('dialog');
    await editor.getByLabel('Nome', { exact: true }).fill('Campanha de teste');
    await editor.getByLabel('Orçamento diário (R$)').fill('25,50');
    await editor.getByRole('button', { name: 'Salvar rascunho' }).click();
    assert.equal(await page.locator('.am-row-name').textContent(), 'Campanha de teste');
    assert.equal(await page.title(), 'Gestor de Anúncios - Gerir anúncios - Campanhas');
    await page.reload();
    await page.locator('.am-row-name').waitFor();
    assert.equal(await page.locator('.am-row-name').textContent(), 'Campanha de teste');
    await page.getByRole('switch', { name: 'Ativar Campanha de teste' }).click();
    assert.equal(await page.getByRole('switch').getAttribute('aria-checked'), 'true');
    await page.locator('[data-campaign-rows] input').check();
    await page.getByRole('button', { name: 'Editar', exact: true }).first().click();
    await editor.getByLabel('Nome', { exact: true }).fill('Campanha editada');
    await editor.getByRole('button', { name: 'Salvar rascunho' }).click();
    await page.getByRole('button', { name: 'Duplicar', exact: true }).click();
    await editor.getByRole('button', { name: 'Duplicar', exact: true }).click();
    assert.equal(await page.locator('[data-campaign-rows] tr').count(), 2);
    await page.getByRole('button', { name: /Conferir e publicar/ }).click();
    await editor.getByRole('button', { name: 'Publicar localmente' }).click();
    assert.equal(await page.getByRole('button', { name: 'Rever e publicar' }).isDisabled(), true);
    await page.locator('[data-level="adsets"]').click();
    await page.getByRole('button', { name: 'Criar anúncio' }).click();
    await editor.getByLabel('Nome', { exact: true }).fill('Conjunto de teste');
    await editor.getByRole('button', { name: 'Salvar rascunho' }).click();
    assert.equal(await page.locator('.am-row-name').textContent(), 'Conjunto de teste');
    await page.locator('[data-level="ads"]').click();
    await page.getByRole('button', { name: 'Criar anúncio' }).click();
    await editor.getByLabel('Nome', { exact: true }).fill('Anúncio de teste');
    await editor.getByRole('button', { name: 'Salvar rascunho' }).click();
    assert.equal(await page.locator('.am-row-name').textContent(), 'Anúncio de teste');
    await page.getByRole('button', { name: 'Descartar rascunhos' }).click();
    await editor.getByRole('button', { name: 'Descartar', exact: true }).click();
    assert.equal(await page.locator('[data-campaign-rows] tr').count(), 0);
    await page.locator('[data-level="campaigns"]').click();
    await page.locator('[data-campaign-rows] input').first().check();
    await page.getByRole('button', { name: 'Mais', exact: true }).click();
    await page.getByRole('menuitem', { name: 'Excluir' }).click();
    await editor.getByRole('button', { name: 'Mover para a lixeira' }).click();
    await page.getByRole('button', { name: 'Histórico' }).click();
    await editor.getByRole('button', { name: 'Restaurar último item excluído' }).click();
    assert.equal(await page.locator('[data-campaign-rows] tr').count(), 2);
    await page.locator('.am-toolbar-right [data-action="columns"]').click();
    await page.getByRole('menuitem', { name: 'Configurar colunas' }).click();
    await editor.getByLabel('Impressões').uncheck();
    await editor.getByRole('button', { name: 'Aplicar' }).click();
    assert.equal(await page.locator('.am-campaign-table th').nth(10).isVisible(), false);
    await page.locator('.am-date-button').click();
    await page.getByRole('menuitem', { name: 'Últimos 7 dias' }).click();
    assert.match(await page.url(), /last_7d/);
    await page.getByRole('button', { name: 'Criar uma visualização' }).click();
    await editor.getByLabel('Nome da visualização').fill('Minha visão');
    await editor.getByRole('button', { name: 'Salvar', exact: true }).click();
    await page.getByRole('button', { name: 'Ver mais' }).click();
    assert.equal(await page.getByRole('menuitem', { name: 'Minha visão' }).isVisible(), true);
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: 'Filtros', exact: true }).click();
    await editor.getByLabel('Status').selectOption('on');
    await editor.getByRole('button', { name: 'Aplicar' }).click();
    assert.equal(await page.locator('[data-campaign-rows] tr[data-row]').count(), 1);
    await page.getByRole('button', { name: 'Filtros', exact: true }).click();
    await editor.getByRole('button', { name: 'Limpar' }).click();
    await page.locator('[data-action="group"]').click();
    await page.getByRole('menuitem', { name: 'Status' }).click();
    assert.equal(await page.locator('.am-group-row').count(), 2);
    await page.getByRole('button', { name: 'Assistente de negócios' }).click();
    assert.equal(await editor.getByText('Resumo da conta selecionada').isVisible(), true);
    await editor.getByRole('button', { name: 'Fechar', exact: true }).last().click();
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Baixar' }).click();
    const download = await downloadPromise;
    assert.match(download.suggestedFilename(), /camp(aigns|anhas).*csv/);
    assert.deepEqual(errors, []);
    console.log('Fluxos locais de criação, edição, publicação e restauração OK');
  } finally { await page.close(); }
}

async function main() {
  const server = spawn(process.execPath, ['server.js'], { env: { ...process.env, PORT: String(port) }, stdio: 'ignore' });
  let browser;
  try {
    await waitForServer();
    browser = await chromium.launch({ ...(chrome ? { executablePath: chrome } : {}), headless: true });
    for (const [width, height] of [[2560, 1230], [1440, 900], [1024, 768], [768, 1024], [390, 844]]) {
      const page = await browser.newPage({ viewport: { width, height } });
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      await page.goto(base + route);
      await page.locator('.am-empty-state').waitFor({ state: 'visible' });
      assert.equal(await page.locator('.am-score').textContent(), '100');
      assert.equal(await page.locator('.am-top-actions .am-primary-button').isDisabled(), true);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      const topLeft = await page.locator('.am-topbar-left').boundingBox();
      const topRight = await page.locator('.am-top-actions').boundingBox();
      assert.ok(topLeft && topRight && (topLeft.x + topLeft.width <= topRight.x + 1 || topLeft.y + topLeft.height <= topRight.y + 1), 'Barras superiores sobrepostas');
      if (width === 2560 && process.env.SCREENSHOT_PATH) await page.screenshot({ path: process.env.SCREENSHOT_PATH });
      if (width === 390 && process.env.MOBILE_SCREENSHOT_PATH) await page.screenshot({ path: process.env.MOBILE_SCREENSHOT_PATH });
      await page.getByRole('button', { name: 'Criar anúncio' }).click();
      assert.equal(await page.getByRole('dialog').isVisible(), true);
      await page.getByRole('button', { name: 'Leads', exact: true }).click();
      assert.equal(await page.getByRole('button', { name: 'Continuar' }).isEnabled(), true);
      await page.getByRole('button', { name: 'Cancelar' }).click();
      await page.getByRole('button', { name: 'Todas as ferramentas' }).click();
      assert.equal(await page.locator('.am-navigation-panel').isVisible(), true);
      await page.keyboard.press('Escape');
      assert.equal(await page.locator('.am-navigation-panel').count(), 0);
      await page.locator('.am-toolbar-right [data-action="columns"]').click();
      assert.equal(await page.getByRole('menu').isVisible(), true);
      await page.keyboard.press('Escape');
      await page.locator('[data-level="adsets"]').click();
      assert.equal(await page.locator('.am-empty-state').isVisible(), true);
      await page.locator('[data-level="campaigns"]').click();
      await page.locator('.am-account-trigger').click();
      assert.equal(await page.locator('.am-account-popover').isVisible(), true);
      await page.keyboard.press('Escape');
      await page.locator('.am-account-trigger').click();
      await page.locator('[data-business="win-fit"]').click();
      await page.locator('[data-account="1635129420478266"]').click();
      await page.locator('[data-campaign-rows] tr').first().waitFor();
      assert.equal(await page.locator('[data-campaign-rows] tr').count(), 2);
      await page.locator('.am-campaign-table th').nth(2).click();
      assert.equal(await page.locator('.am-campaign-table th').nth(2).getAttribute('aria-sort'), 'ascending');
      await page.locator('[data-filter="active"]').click();
      assert.equal(await page.locator('[data-campaign-rows] tr').count(), 1);
      assert.deepEqual(errors, []);
      console.log(`${width}×${height} OK`);
      await page.close();
    }
    await testLocalWorkflows(browser);
  } finally {
    await browser?.close();
    server.kill();
  }
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
