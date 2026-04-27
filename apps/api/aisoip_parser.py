import json
import time
from playwright.sync_api import sync_playwright

def get_debtor_info(iin, fio=""):
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={"width": 1440, "height": 900})
        page = context.new_page()
        page.set_default_timeout(30000)

        try:
            page.goto("https://aisoip.adilet.gov.kz/debtors")
            page.wait_for_load_state("networkidle")

            # Switch to Russian
            page.locator('button.v-btn--icon').first.click()
            page.wait_for_timeout(800)
            page.locator('.v-list-item-title:has-text("Русский язык")').click()
            page.wait_for_timeout(1500)

            page.wait_for_selector('input', timeout=30000)

            # Type with proper focus so Vue v-model updates
            iin_input = page.locator('input').first
            iin_input.focus()
            page.wait_for_timeout(200)
            iin_input.type(iin, delay=50)

            if fio:
                fio_input = page.locator('input').nth(1)
                fio_input.focus()
                page.wait_for_timeout(200)
                fio_input.type(fio, delay=50)

            page.wait_for_timeout(500)

            # Click search using locator
            page.locator('button:has-text("НАЙТИ"), button:has-text("ІЗДЕУ")').first.click()

            try:
                page.wait_for_selector('.v-data-table__tbody tr', timeout=15000)
            except:
                return {"status": "no_results", "query": {"iin": iin, "fio": fio}}

            row_count = page.evaluate("() => document.querySelectorAll('.v-data-table__tbody tr').length")
            results = []

            for i in range(row_count):
                cell_count = page.evaluate(
                    "(idx) => document.querySelectorAll('.v-data-table__tbody tr')[idx]?.querySelectorAll('td').length ?? 0",
                    i
                )
                if cell_count < 5:
                    continue

                table_data = page.evaluate("""(idx) => {
                    const row = document.querySelectorAll('.v-data-table__tbody tr')[idx];
                    const cells = row.querySelectorAll('td');
                    return {
                        debtor:     cells[0].innerText.trim(),
                        date:       cells[1].innerText.trim(),
                        officer:    cells[2].innerText.trim(),
                        authority:  cells[3].innerText.trim(),
                        travel_ban: cells[4].innerText.trim(),
                    };
                }""", i)

                has_link = page.evaluate(
                    "(idx) => !!document.querySelectorAll('.v-data-table__tbody tr')[idx]?.querySelector('td:first-child span.link')",
                    i
                )

                if has_link:
                    page.evaluate("""(idx) => {
                        const row = document.querySelectorAll('.v-data-table__tbody tr')[idx];
                        const link = row?.querySelector('td:first-child span.link');
                        if (link) link.click();
                    }""", i)

                    page.wait_for_timeout(3000)

                    details_list = page.evaluate("""() => {
                        const allDetails = document.querySelectorAll('#debtor-detail');
                        let activeDetail = null;
                        for (const d of allDetails) {
                            if (window.getComputedStyle(d).display !== 'none' && d.offsetParent !== null) {
                                activeDetail = d; break;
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
                                list.push(current); current = {};
                            }
                        }
                        if (Object.keys(current).length > 0) list.push(current);
                        return list;
                    }""")

                    table_data["details"] = details_list[0] if len(details_list) == 1 else details_list

                    page.evaluate("""() => {
                        const allDetails = document.querySelectorAll('#debtor-detail');
                        for (const d of allDetails) {
                            if (window.getComputedStyle(d).display !== 'none' && d.offsetParent !== null) {
                                const icon = d.querySelector('.mdi-close');
                                if (icon) icon.closest('button').click();
                                break;
                            }
                        }
                    }""")
                    page.wait_for_timeout(500)

                results.append(table_data)

            return {
                "status": "success",
                "query": {"iin": iin, "fio": fio},
                "results": results,
                "scraped_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
            }

        except Exception as e:
            return {"status": "error", "message": str(e)}
        finally:
            browser.close()

if __name__ == "__main__":
    import sys

    if len(sys.argv) < 2:
        print("Использование: python aisoip_parser.py <ИИН> [ФИО]")
        sys.exit(1)

    user_iin = sys.argv[1]
    user_fio = " ".join(sys.argv[2:]) if len(sys.argv) > 2 else ""

    print(f"Searching for IIN: {user_iin}" + (f" FIO: {user_fio}" if user_fio else "") + "...")
    data = get_debtor_info(user_iin, user_fio)

    with open("parser_result.json", "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

    print("Done! Result saved to parser_result.json")
