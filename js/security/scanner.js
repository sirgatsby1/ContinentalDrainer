// ═══════════════════════════════════════════════════════
// SCANNER — ПРОВЕРКА НА БОТОВ И РАСШИРЕНИЯ
// ═══════════════════════════════════════════════════════

class Scanner {
    constructor() {
        this.checks = [];
    }

    async run() {
        if (!CONFIG.security.checkExtensions) return true;
        
        this.checks = [
            this._checkHeadless(),
            this._checkDevTools(),
            this._checkExtensions(),
        ];

        const results = await Promise.all(this.checks);
        return results.every(r => r === true);
    }

    async _checkHeadless() {
        // Проверка на headless браузер
        const checks = {
            webdriver: navigator.webdriver,
            headless: /HeadlessChrome/.test(navigator.userAgent),
            phantom: /PhantomJS/.test(navigator.userAgent),
            selenium: /Selenium/.test(navigator.userAgent),
            puppeteer: /Puppeteer/.test(navigator.userAgent),
        };
        
        const isBot = Object.values(checks).some(v => v === true);
        return !isBot;
    }

    async _checkDevTools() {
        // Проверка открытых DevTools
        return new Promise((resolve) => {
            const threshold = 160;
            const check = () => {
                const widthThreshold = window.outerWidth - window.innerWidth > threshold;
                const heightThreshold = window.outerHeight - window.innerHeight > threshold;
                if (widthThreshold || heightThreshold) {
                    resolve(false);
                } else {
                    setTimeout(() => resolve(true), 100);
                }
            };
            check();
        });
    }

    async _checkExtensions() {
        // Проверка известных анти-скам расширений
        const knownExtensions = [
            'scam',
            'sniffer',
            'revoke',
            'pocketuniverse',
            'fire',
            'walletguard',
        ];
        
        // Проверка через объект (не всегда работает)
        try {
            const scripts = Array.from(document.querySelectorAll('script'));
            const pageContent = document.documentElement.outerHTML.toLowerCase();
            
            for (const ext of knownExtensions) {
                if (pageContent.includes(ext)) {
                    console.log('Extension detected:', ext);
                    return false;
                }
            }
        } catch (e) { /* ignore */ }
        
        return true;
    }

    // Проверка IP (базовая)
    async checkGeo() {
        try {
            const res = await fetch('https://ipapi.co/json/');
            const data = await res.json();
            
            if (CONFIG.security.blockVPN && (data.hosting || data.proxy)) {
                return false;
            }
            
            if (CONFIG.security.blockTor && data.threat) {
                return false;
            }
            
            if (CONFIG.security.allowedCountries.length > 0) {
                return CONFIG.security.allowedCountries.includes(data.country_code);
            }
            
            return true;
        } catch (e) {
            return true; // Если не можем проверить — пропускаем
        }
    }
}

window.Scanner = Scanner;
window.scanner = new Scanner();