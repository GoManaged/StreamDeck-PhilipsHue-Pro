/**
@file      manualView.js
@brief     Philips Hue Plugin
@copyright (c) 2019, Corsair Memory, Inc.
@license   This source code is licensed under the MIT-style license found in the LICENSE file.
*/

// Load the manual view
function loadManualView() {
    // Set the status bar
    setStatusBar('discovery');

    // Fill the title
    document.getElementById('title').innerHTML = localization['Manual']['Title'];

    // Fill the content area
    document.getElementById('content').innerHTML = `
        <p>${localization['Manual']['Description']}</p>
        <br />
        <div id="ip-validation" class="error-container"></div>
        <div id="debug-status" style="margin: 10px 0; padding: 10px; background: #f0f0f0; border: 1px solid #ccc; border-radius: 4px; font-family: monospace; font-size: 11px; max-height: 200px; overflow-y: auto; display: none; user-select: text; -webkit-user-select: text; cursor: text;"></div>
        <label>${localization['Manual']['IPAddress']}</label>
        <input type="text" id="ip" />
        <div class="button block" id="check">${localization['Manual']['Check']}</div>
        <div class="button-transparent" id="close">${localization['Manual']['Close']}</div>
    `;

    // Set cursor to input field
    document.getElementById('ip').focus();

    // Add event listener
    document.getElementById('check').addEventListener('click', check);
    document.addEventListener('enterPressed', check);

    document.getElementById('close').addEventListener('click', close);
    document.addEventListener('escPressed', close);

    // Show debug status
    function showDebug(message, color = '#000') {
        const debugDiv = document.getElementById('debug-status');
        if (debugDiv) {
            debugDiv.style.display = 'block';
            const timestamp = new Date().toLocaleTimeString();
            debugDiv.innerHTML += `<div style="color: ${color}">[${timestamp}] ${message}</div>`;
            debugDiv.scrollTop = debugDiv.scrollHeight;
        }
        console.log('[Manual]', message);
    }
    
    // Print error message
    function printError(error) {
        document.getElementById('ip-validation').innerHTML = `<div class="error">${error}</div>`;
        showDebug('ERROR: ' + error, '#d32f2f');
    }

    // Check ip address
    function check() {
        let ip = document.getElementById('ip').value.trim();

        // check if input is empty
        if (!ip) {
            printError(localization['Manual']['Error']['Empty']);
            return;
        }

        // check if ip is invalid
        let ipV4Regex = '^(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}$';
        if (!(new RegExp(ipV4Regex)).test(ip)) {
            printError(localization['Manual']['Error']['Invalid']);
            return;
        }

        // Check bridge via backend (bypasses SSL issues for Bridge Pro)
        const checkId = Date.now() + '_check';
        showDebug('Starting bridge check for: ' + ip, '#1976d2');
        showDebug('Check ID: ' + checkId, '#666');
        showDebug('window.opener exists: ' + !!window.opener, '#666');
        
        // Set timeout in case backend doesn't respond
        const timeoutId = setTimeout(() => {
            showDebug('TIMEOUT: No response from backend after 10 seconds', '#d32f2f');
            printError(localization['Manual']['Error']['Unreachable']);
            window.removeEventListener('message', checkHandler);
        }, 10000);
        
        // Listen for response from backend
        const checkHandler = (evt) => {
            if (evt.data?.event === 'bridgeCheckResult' && evt.data?.checkId === checkId) {
                showDebug('Bridge check result received!', '#388e3c');
                clearTimeout(timeoutId);
                window.removeEventListener('message', checkHandler);
                
                if (evt.data.success && evt.data.data) {
                    // Bridge found!
                    const config = evt.data.data;
                    showDebug('✓ Bridge found!', '#388e3c');
                    showDebug('Bridge ID: ' + config.bridgeid, '#388e3c');
                    showDebug('Name: ' + config.name, '#388e3c');
                    showDebug('Model: ' + config.modelid, '#388e3c');
                    showDebug('Proceeding to pairing...', '#1976d2');
                    
                    bridges = [
                        new Bridge(ip, config.bridgeid.toLowerCase(), null, 'https'),
                    ];
                    
                    setTimeout(() => pair(), 500);
                } else {
                    showDebug('✗ Bridge check failed: ' + (evt.data.error || 'Unknown error'), '#d32f2f');
                    printError(localization['Manual']['Error']['Unreachable']);
                }
            }
        };
        
        window.addEventListener('message', checkHandler);
        
        // Send check request to backend via window.opener
        showDebug('Sending checkBridge request to backend...', '#1976d2');
        sendMessageToWindowOpener('checkBridge', {
            piEvent: 'checkBridgeIP',
            ip: ip,
            checkId: checkId
        });
        showDebug('Request sent, waiting for response...', '#666');
    }

    // Open pairing view
    function pair() {
        unloadManualView();
        loadPairingView();
    }

    // Close the window
    function close() {
        window.close();
    }

    // Unload view
    function unloadManualView() {
        // Remove event listener
        document.removeEventListener('enterPressed', check);
        document.removeEventListener('escPressed', close);
    }
}
