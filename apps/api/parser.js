const { chromium } = require('playwright');

async function getDebtorInfo(iin, fio = '') {
  let browser;
  try {
    browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    const page = await context.newPage();
    page.setDefaultTimeout(30000);
    await page.goto('https://aisoip.adilet.gov.kz/debtors');
    await page.waitForLoadState('networkidle');

    // Switch to Russian
    await page.locator('button.v-btn--icon').first().click();
    await page.waitForTimeout(800);
    await page.locator('.v-list-item-title:has-text("Русский язык")').click();
    await page.waitForTimeout(1500);

    await page.waitForSelector('input', { timeout: 30000 });

    // Type into IIN input with proper focus/events so Vue v-model updates
    const iinInput = page.locator('input').first();
    await iinInput.focus();
    await page.waitForTimeout(200);
    await iinInput.type(iin, { delay: 50 });

    if (fio) {
      const fioInput = page.locator('input').nth(1);
      await fioInput.focus();
      await page.waitForTimeout(200);
      await fioInput.type(fio, { delay: 50 });
    }

    await page.waitForTimeout(500);

    // Click search — use locator which handles scrolling automatically
    await page.locator('button:has-text("НАЙТИ"), button:has-text("ІЗДЕУ")').first().click();

    try {
      await page.waitForSelector('.v-data-table__tbody tr', { timeout: 15000 });
    } catch {
      return { status: 'no_results', query: { iin, fio } };
    }

    const rowCount = await page.evaluate(
      () => document.querySelectorAll('.v-data-table__tbody tr').length
    );

    const results = [];

    for (let i = 0; i < rowCount; i++) {
      const cellCount = await page.evaluate(
        (idx) => document.querySelectorAll('.v-data-table__tbody tr')[idx]?.querySelectorAll('td').length ?? 0,
        i
      );
      if (cellCount < 5) continue;

      const tableData = await page.evaluate((idx) => {
        const row = document.querySelectorAll('.v-data-table__tbody tr')[idx];
        const cells = row.querySelectorAll('td');
        return {
          debtor:     cells[0].innerText.trim(),
          date:       cells[1].innerText.trim(),
          officer:    cells[2].innerText.trim(),
          authority:  cells[3].innerText.trim(),
          travel_ban: cells[4].innerText.trim(),
        };
      }, i);

      tableData.details = [];

      const hasLink = await page.evaluate(
        (idx) => !!document.querySelectorAll('.v-data-table__tbody tr')[idx]?.querySelector('td:first-child span.link'),
        i
      );

      if (hasLink) {
        await page.evaluate((idx) => {
          const row = document.querySelectorAll('.v-data-table__tbody tr')[idx];
          const link = row?.querySelector('td:first-child span.link');
          if (link) link.click();
        }, i);

        await page.waitForTimeout(3000);

        const detailsList = await page.evaluate(() => {
          const allDetails = document.querySelectorAll('#debtor-detail');
          let activeDetail = null;
          for (const d of allDetails) {
            if (window.getComputedStyle(d).display !== 'none' && d.offsetParent !== null) {
              activeDetail = d;
              break;
            }
          }
          if (!activeDetail && allDetails.length > 0) activeDetail = allDetails[0];
          if (!activeDetail) return [];

          const rows = activeDetail.querySelectorAll('tr');
          const list = [];
          let current = {};

          for (const row of rows) {
            const tds = row.querySelectorAll('td');
            if (tds.length === 2) {
              const key = tds[0].innerText.trim();
              const val = tds[1].innerText.trim();
              if (key) {
                if (key in current) { list.push(current); current = {}; }
                current[key] = val;
              }
            } else if (tds.length === 1 && Object.keys(current).length > 0) {
              list.push(current);
              current = {};
            }
          }
          if (Object.keys(current).length > 0) list.push(current);
          return list;
        });

        tableData.details = detailsList;

        await page.evaluate(() => {
          const allDetails = document.querySelectorAll('#debtor-detail');
          for (const d of allDetails) {
            if (window.getComputedStyle(d).display !== 'none' && d.offsetParent !== null) {
              const icon = d.querySelector('.mdi-close');
              if (icon) icon.closest('button').click();
              break;
            }
          }
        });
        await page.waitForTimeout(500);
      }

      results.push(tableData);
    }

    return {
      status: 'success',
      query: { iin, fio },
      results,
      scraped_at: new Date().toISOString(),
    };
  } catch (err) {
    return { status: 'error', message: err.message };
  } finally {
    if (browser) await browser.close();
  }
}

module.exports = { getDebtorInfo };
