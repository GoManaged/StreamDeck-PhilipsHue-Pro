/**
@file      main.js
@brief     Philips Hue Plugin
@copyright (c) 2019, Corsair Memory, Inc.
@license   This source code is licensed under the MIT-style license found in the LICENSE file.
*/

/* SETUP WINDOW */

// Global variable containing the localizations
var localization = null;

// Global variable containing the discovered bridges
var bridges = [];
var discoveredBridges = [];

// Global variable containing the paired bridge
var bridge = null;

function sendMessageToWindowOpener(evt, cmd) {
    console.log('sendMessageToWindow::main.js', cmd, window.opener);
    const bc = window.opener;
    if(!bc) return;

    switch(evt) {
        case 'opened':
            bc.postMessage({ event: 'opened', data: cmd });
            break;
        case 'discovery':
            bc.postMessage({ event: 'discovery', data: cmd });
            break;
        case 'checkBridge':
            // Forward checkBridgeIP request to plugin backend
            console.log('[Setup main.js] Received checkBridge request:', cmd);
            console.log('[Setup main.js] window.opener (bc) exists?', !!bc);
            console.log('[Setup main.js] bc.document exists?', !!bc.document);
            if (bc.document) {
                console.log('[Setup main.js] Dispatching checkBridgeIP CustomEvent to bc.document');
                bc.document.dispatchEvent(new CustomEvent('checkBridgeIP', { detail: cmd }));
                console.log('[Setup main.js] CustomEvent dispatched');
            } else {
                console.error('[Setup main.js] bc.document not available!');
            }
            break;
        default:
            break;
    }
    bc.postMessage({ event: 'updateData', data: cmd });
}

// received from: sendMessageToWindow
const messageFromWindow = (evt) => {
    console.log("SETUP got message from window in main", evt.data?.event, evt.data);
    if(!evt.data) return;
    const event = evt.data.event;
    const data = evt.data.data;
    switch(event) {
        case 'discoveredBridges':
            bridges.push(...data);
            discoveredBridges.push(...data);
            console.log(bridges);
            break;
        case 'bridgeCheckResult':
            // Forward bridge check results back to the document
            window.postMessage(evt.data, '*');
            break;
        case 'updatePreview':

            break;
        case 'updateData':

            break;
    }
};

window.addEventListener('message', messageFromWindow);

// Global function to set the status bar to the correct view
function setStatusBar(view) {
    // Remove active status from all status cells
    let statusCells = document.getElementsByClassName('status-cell');
    Array.from(statusCells).forEach((cell) => {
        cell.classList.remove('active');
    });

    // Set it only to the current one
    document.getElementById('status-' + view).classList.add('active');
}

// Main function run after the page is fully loaded
window.onload = () => {
    // Bind enter and ESC keys
    document.addEventListener('keydown', (e) => {
        if(e.key === 'Enter') {
            let event = new CustomEvent('enterPressed');
            document.dispatchEvent(event);
        }
        else if(e.key === 'Esc' || e.key === 'Escape') {
            let event = new CustomEvent('escPressed');
            document.dispatchEvent(event);
        }
    });

    // Get the url parameter
    let url = new URL(window.location.href);
    let language = url.searchParams.get('language');

    // Load the localizations
    getLocalization(language, (inStatus, inLocalization) => {
        if(inStatus) {
            // Save the localizations globally
            localization = inLocalization[ 'Setup' ];

            // Show the intro view
            loadIntroView();
        }
        else {
            document.getElementById('content').innerHTML = `<p>${inLocalization}</p>`;
        }
    });
    setTimeout(() => {
        sendMessageToWindowOpener('opened', { sendBridges: true });
    }, 1);

};
