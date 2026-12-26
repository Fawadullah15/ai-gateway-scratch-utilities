import asyncio
from playwright.async_api import async_playwright

async def run():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        context = await browser.new_context(viewport={'width': 1440, 'height': 900})
        page = await context.new_page()
        await page.add_init_script("sessionStorage.setItem('quantum-ai-brand-seen', 'true');")
        await page.goto('http://localhost:3000', wait_until='domcontentloaded')
        await page.wait_for_timeout(2500)
        await page.screenshot(path='C:/Users/Pc/.gemini/antigravity/brain/4fb18e68-12b1-42fc-9d53-235dba885934/home_desktop_loaded.png')
        print("Captured home_desktop_loaded.png")
        await browser.close()

asyncio.run(run())
