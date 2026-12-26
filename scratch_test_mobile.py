from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={'width': 390, 'height': 844})
    page.on('console', lambda m: print('CONSOLE:', m.text))
    page.add_init_script("""
        sessionStorage.setItem('quantum-ai-brand-seen', 'true');
        localStorage.setItem('qa_cookie_consent', JSON.stringify({
            necessary: true,
            analytics: false,
            marketing: false,
            timestamp: new Date().toISOString(),
            version: '1.0'
        }));
        localStorage.setItem('qa_sound_prompt_dismissed', 'true');
    """)
    page.goto('http://localhost:3000/', wait_until='load')
    page.wait_for_timeout(2000)
    browser.close()
