class Scanner {
    async run() {
        if (navigator.webdriver) return false;
        if (/HeadlessChrome|PhantomJS|Puppeteer|Selenium/i.test(navigator.userAgent)) return false;
        const threshold = 160;
        if (window.outerWidth - window.innerWidth > threshold || window.outerHeight - window.innerHeight > threshold) return false;
        return true;
    }
}
window.Scanner = Scanner;