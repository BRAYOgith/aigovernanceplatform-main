/**
 * Project Sentinel: Direct Console Inversion Script
 * Copy and paste this into your ChatGPT/Claude/Gemini console to start live monitoring.
 */

(function () {
    const SENTINEL_CH = new BroadcastChannel('sentinel_live_traffic');
    console.log("%c[SENTINEL] Live Inversion Bridge Initialized", "background: #1e293b; color: #38bdf8; padding: 10px; border-radius: 5px; font-weight: bold;");

    function dispatch(txt) {
        if (!txt || txt.length < 3) return;

        const payload = {
            timestamp: new Date().toISOString(),
            source: window.location.hostname,
            content: txt,
            url: window.location.href,
            type: "LIVE_CAPTURE"
        };

        // 1. Try BroadcastChannel (Standard same-origin)
        SENTINEL_CH.postMessage(payload);

        // 2. Try Window PostMessage (Teleport via Extension Bridge)
        window.postMessage({
            type: 'SENTINEL_BRIDGE_EXPORT',
            payload: payload
        }, "*");

        console.log("%c[SENTINEL] Intercepted & Relayed To Dashboard", "color: #10b981; font-weight: bold;");
    }

    // Capture Enter key on any chat-like input
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            const el = document.activeElement;
            if (el && (
                el.tagName === 'TEXTAREA' ||
                el.contentEditable === 'true' ||
                el.getAttribute('role') === 'textbox'
            )) {
                setTimeout(() => dispatch(el.innerText || el.value), 50);
            }
        }
    }, true);

    // Capture Common AI "Send" button clicks
    window.addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (btn && (
            btn.getAttribute('aria-label')?.toLowerCase().includes('send') ||
            btn.innerText?.toLowerCase().includes('send') ||
            btn.querySelector('svg')
        )) {
            const area = document.querySelector('textarea, [contenteditable="true"], [role="textbox"]');
            if (area) setTimeout(() => dispatch(area.innerText || area.value), 50);
        }
    }, true);
})();
