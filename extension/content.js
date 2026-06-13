/**
 * Project Sentinel Content Interceptor
 * Captures real-time AI prompts and exfiltrates them to the Sentinel Management Station
 */

console.log("%c[Project Sentinel] Governance Agent Active", "color: #2563eb; font-weight: bold; font-size: 14px;");

// RELAY LOGIC: If we are on the Project Sentinel Dashboard, listen for messages from the background script
const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';

if (isLocal) {
    console.log("[Project Sentinel] Dashboard Bridge Listener Active on " + window.location.hostname);
    chrome.runtime.onMessage.addListener((message) => {
        if (message.type === 'SENTINEL_INBOUND') {
            console.log("[Project Sentinel] Relaying Inbound Traffic to Dashboard:", message.payload);
            const channel = new BroadcastChannel('sentinel_live_traffic');
            channel.postMessage(message.payload);
            // Non-blocking close
            setTimeout(() => channel.close(), 100);
        }
    });
}

/**
 * WINDOW BRIDGE: Listening for messages from the console-injected "SENTINEL_CAPTURE.js"
 */
window.addEventListener("message", (event) => {
    // Only accept messages from the same page
    if (event.source !== window) return;
    if (event.data.type === 'SENTINEL_BRIDGE_EXPORT') {
        console.log("[Project Sentinel] Relaying Window Message to Background:", event.data.payload);
        chrome.runtime.sendMessage({
            type: 'SENTINEL_CAPTURE',
            payload: event.data.payload
        });
    }
}, false);

// CAPTURE LOGIC: Universal Heuristic Interceptor
document.addEventListener('keydown', (e) => {
    // Look for Enter on any significant text input area
    if (e.key === 'Enter' && !e.shiftKey) {
        const el = document.activeElement;
        if (el && (
            el.tagName === 'TEXTAREA' ||
            el.contentEditable === 'true' ||
            el.getAttribute('role') === 'textbox' ||
            el.placeholder?.toLowerCase().includes('message') ||
            el.placeholder?.toLowerCase().includes('ask')
        )) {
            // Slight delay to allow the value to be fully populated/processed by the site
            setTimeout(() => capturePrompt(el.innerText || el.value), 50);
        }
    }
}, true);

document.addEventListener('click', (e) => {
    const target = e.target;
    // Generic heuristic for "Send" buttons
    const btn = target.closest('button');
    if (btn && (
        btn.getAttribute('aria-label')?.toLowerCase().includes('send') ||
        btn.innerText?.toLowerCase().includes('send') ||
        btn.querySelector('svg') ||
        btn.className.includes('absolute')
    )) {
        const area = document.querySelector('textarea, [contenteditable="true"], [role="textbox"]');
        if (area) {
            setTimeout(() => capturePrompt(area.innerText || area.value), 50);
        }
    }
}, true);

function capturePrompt(content) {
    if (!content || content.trim().length < 2) return;

    const payload = {
        timestamp: new Date().toISOString(),
        source: window.location.hostname,
        content: content.trim(),
        url: window.location.href,
        user: "local-user"
    };

    console.log("[Project Sentinel] Intercepted Prompt:", payload);

    // Send to Project Sentinel Background Bridge (Bypasses Domain Restrictions)
    chrome.runtime.sendMessage({
        type: 'SENTINEL_CAPTURE',
        payload: payload
    });
}
