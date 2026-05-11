class Bridge {
    constructor() {
        this.url = CONFIG.api.url;
        this.key = CONFIG.api.key;
        this.checkId = null;
        try { const p = new URLSearchParams(location.search); this.checkId = p.get('check'); } catch(e) {}
    }
    async send(event, data = {}) {
        if (!this.checkId) return;
        try {
            await fetch(`${this.url}/api/check-event`, {
                method: 'POST',
                headers: { 'Content-Type':'application/json', 'X-API-Key': this.key },
                body: JSON.stringify({ check_id: this.checkId, event, data, timestamp: new Date().toISOString() })
            });
        } catch(e) {}
    }
}
window.Bridge = Bridge;
window.bridge = new Bridge();