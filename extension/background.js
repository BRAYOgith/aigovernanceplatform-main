/**
 * Project Sentinel: Background Bridge
 * Bridges the gap between External Sites (OpenAI/Claude) and the Sentinel Dashboard (localhost)
 */

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === 'SENTINEL_CAPTURE') {
        console.log("[Sentinel Background] Relaying intercept:", message.payload);

        // Find all Project Sentinel tabs and relay the data
        chrome.tabs.query({ url: ["*://localhost:*/*", "*://127.0.0.1:*/*"] }, (tabs) => {
            tabs.forEach(tab => {
                chrome.tabs.sendMessage(tab.id, {
                    type: 'SENTINEL_INBOUND',
                    payload: message.payload
                }).catch(err => {
                    // Tab might not have a listener yet or be inactive
                    console.log("[Sentinel Background] Tablet relay skipped for tab:", tab.id);
                });
            });
        });

        // Also try BroadcastChannel for same-origin (if dashboard is on same origin as extension, which it isn't, but good for local dev)
        const channel = new BroadcastChannel('sentinel_live_traffic');
        channel.postMessage(message.payload);
        channel.close();
    }
});
