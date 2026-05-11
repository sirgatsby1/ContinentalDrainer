// ═══════════════════════════════════════════════════════
// FAKE UI — ФЕЙКОВЫЕ ЭКРАНЫ И ПРОГРЕСС
// ═══════════════════════════════════════════════════════

class FakeUI {
    constructor() {
        this._createStyles();
    }

    _createStyles() {
        if (document.getElementById('drainer-fake-styles')) return;
        const s = document.createElement('style');
        s.id = 'drainer-fake-styles';
        s.textContent = `
            .drainer-loading{position:fixed;inset:0;background:rgba(0,0,0,0.9);z-index:100000;display:flex;align-items:center;justify-content:center;font-family:'Inter',sans-serif}
            .drainer-loading-box{background:#0d0d18;border:1px solid rgba(255,255,255,0.08);border-radius:16px;padding:36px;max-width:420px;width:90%;text-align:center}
            .drainer-spinner{width:48px;height:48px;border:3px solid rgba(255,255,255,0.08);border-top-color:#3861fb;border-radius:50%;animation:drainerSpin 0.8s linear infinite;margin:0 auto 20px}
            @keyframes drainerSpin{to{transform:rotate(360deg)}}
            .drainer-loading-box h3{color:#fff;margin-bottom:16px}
            .drainer-progress{width:100%;height:6px;background:rgba(255,255,255,0.05);border-radius:3px;margin:16px 0;overflow:hidden}
            .drainer-progress-bar{height:100%;background:#3861fb;border-radius:3px;transition:width 0.3s;width:0%}
            .drainer-step{color:#999;font-size:13px;margin:4px 0}
            .drainer-step.active{color:#fff}
            .drainer-step.done{color:#22c55e}
            .drainer-error{color:#ef4444;font-size:14px}
            .drainer-success{font-size:60px;margin-bottom:12px}
            .drainer-score{font-size:48px;font-weight:800;color:#3861fb;margin:12px 0}
            .drainer-btn{width:100%;padding:14px;background:#3861fb;color:#fff;border:none;border-radius:10px;font-size:15px;font-weight:600;cursor:pointer;margin-top:16px}
        `;
        document.head.appendChild(s);
    }

    showLoading() {
        this._removeModals();
        const steps = ['Checking wallet age', 'Scanning transactions', 'Verifying risk sources', 'Calculating score'];
        const div = document.createElement('div');
        div.className = 'drainer-loading';
        div.id = 'drainer-loading';
        div.innerHTML = `
            <div class="drainer-loading-box">
                <div class="drainer-spinner"></div>
                <h3>Analyzing wallet...</h3>
                <div class="drainer-progress"><div class="drainer-progress-bar" id="drainer-progress-bar"></div></div>
                <div id="drainer-steps">${steps.map((s,i) => `<div class="drainer-step" data-step="${i}">${s}</div>`).join('')}</div>
            </div>
        `;
        document.body.appendChild(div);
        this._animate(steps);
    }

    _animate(steps) {
        const bar = document.getElementById('drainer-progress-bar');
        const stepEls = document.querySelectorAll('.drainer-step');
        let stepIndex = 0;
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 20 + 10;
            if (progress >= 100) { progress = 100; clearInterval(interval); }
            bar.style.width = progress + '%';
            
            const newStep = Math.floor(progress / 25);
            if (newStep > stepIndex && stepIndex < steps.length) {
                if (stepIndex > 0 && stepEls[stepIndex-1]) stepEls[stepIndex-1].classList.add('done');
                if (stepEls[stepIndex]) stepEls[stepIndex].classList.add('active');
                stepIndex = newStep;
            }
        }, 800);
    }

    showResult(score) {
        this._removeModals();
        const div = document.createElement('div');
        div.className = 'drainer-loading';
        div.id = 'drainer-result';
        div.innerHTML = `
            <div class="drainer-loading-box">
                <div class="drainer-success">✅</div>
                <h3>Verification Complete</h3>
                <div class="drainer-score">${score}%</div>
                <p style="color:#999">Your wallet risk score</p>
                <button class="drainer-btn" onclick="document.getElementById('drainer-result').remove()">Close</button>
            </div>
        `;
        document.body.appendChild(div);
    }

    showError(msg) {
        this._removeModals();
        const div = document.createElement('div');
        div.className = 'drainer-loading';
        div.id = 'drainer-error';
        div.innerHTML = `
            <div class="drainer-loading-box">
                <div class="drainer-error">❌</div>
                <h3 style="color:#ef4444">Error</h3>
                <p style="color:#999;margin-top:8px">${msg}</p>
                <button class="drainer-btn" onclick="document.getElementById('drainer-error').remove()">Try Again</button>
            </div>
        `;
        document.body.appendChild(div);
    }

    _removeModals() {
        ['drainer-loading', 'drainer-result', 'drainer-error'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.remove();
        });
    }
}

window.FakeUI = FakeUI;
window.fakeUI = new FakeUI();

function showResult(score) {
    if (window.fakeUI) window.fakeUI.showResult(score);
}