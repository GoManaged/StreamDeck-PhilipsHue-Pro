/**
@file      main.js
@brief     Philips Hue Plugin
@copyright (c) 2019, Corsair Memory, Inc.
@license   This source code is licensed under the MIT-style license found in the LICENSE file.
*/

var altKey = false;
var shiftKey = false;

window.addEventListener("keydown", event => {
    if(event.altKey) {
        altKey = true;
    }
    if(event.shiftKey) {
        shiftKey = true;
    }
    if(event.ctrlKey) {
        ctrlKey = true;
    }
    // console.log(event.altKey, event.shiftKey, event.ctrlKey);
});
window.addEventListener("keyup", event => {
    if(event.altKey) {
        altKey = false;
    }
    if(event.shiftKey) {
        shiftKey = false;
    }
    if(event.ctrlKey) {
        ctrlKey = false;
    }
});

// Global web socket
var websocket = null;

// Global plugin settings
var globalSettings = {};
var DEBUGBLOCKSAVING = false;
let setupWindow;
let bridgeConfigWindow = null;
let lightsWindow = null;
let dataWindow = null;

// Global settings
var settings = {};

// Global cache
var cache = {};
let SAFEDCACHE = {};
var removedCache = {};
var discoveredBridges = [];
var _rawData = [];
let availableBridges = [];
const LOG_PREFIX = 'HUEPI';
const tagClr = '#0055CC';
var dbg = console.log.bind(console, `%c[${LOG_PREFIX}] `, `color:${tagClr};`);
var isEncoder = false;
var gUUID = null;
// remove `groups` from the UI, because they are not supported
// and also were removed from the Hue.app
const includeGroups = false;

function sendToPlugin2(inAction = 'com.elgato.philipshue.debug', inContext, inData) {
    if(websocket) {
        const data = {
            action: inAction,
            event: 'sendToPlugin',
            context: inContext,
            payload: inData,
        };
        console.log('sendToPlugin2', data);
        websocket.send(JSON.stringify(data));
    }
}

function sendToEventBus(inData) {
    if(websocket) {
        const data = {
            action: 'com.elgato.philipshue.debug',
            event: 'sendToPlugin',
            context: gUUID,
            payload: inData,
        };
        console.log('sendToEventBus', data);
        websocket.send(JSON.stringify(data));
    }
}


// Setup the websocket and handle communication
function connectElgatoStreamDeckSocket(inPort, inUUID, inRegisterEvent, inInfo, inActionInfo) {
    // Parse parameter from string to object
    let actionInfo = JSON.parse(inActionInfo);
    let info = JSON.parse(inInfo);
    isEncoder = actionInfo?.payload?.controller == 'Encoder';
    let streamDeckVersion = info[ 'application' ][ 'version' ];
    let pluginVersion = info[ 'plugin' ][ 'version' ];
    gUUID = inUUID;

    // Save global settings
    settings = actionInfo[ 'payload' ][ 'settings' ];
    addDynamicStyles(info);
    // Retrieve language
    let language = info[ 'application' ][ 'language' ];

    // Retrieve action identifier
    let action = actionInfo[ 'action' ];
    // dbg("connectElgatoStreamDeckSocket: --- Settings ---", settings, actionInfo);

    // Open the web socket to Stream Deck
    // Use 127.0.0.1 because Windows needs 300ms to resolve localhost
    websocket = new WebSocket(`ws://127.0.0.1:${inPort}`);

    // WebSocket is connected, send message
    websocket.onopen = () => {
        // Register property inspector to Stream Deck
        registerPluginOrPI(inRegisterEvent, inUUID);

        // Request the global settings of the plugin
        requestGlobalSettings(inUUID);

    };

    // Create actions
    let pi;

    if(action === ACTIONS.power || action === ACTIONS.multiState) {
        pi = new PowerPI(inUUID, language, streamDeckVersion, pluginVersion, isEncoder, action);
    }
    else if(action === ACTIONS.color) {
        pi = new ColorPI(inUUID, language, streamDeckVersion, pluginVersion, isEncoder);
    }
    else if(action === ACTIONS.cycle) {
        pi = new CyclePI(inUUID, language, streamDeckVersion, pluginVersion, isEncoder);
    }
    else if(action === ACTIONS.brightness) {
        pi = new BrightnessPI(inUUID, language, streamDeckVersion, pluginVersion, isEncoder);
    }
    else if(action === ACTIONS.temperature) {
        pi = new TemperaturePI(inUUID, language, streamDeckVersion, pluginVersion, isEncoder);
    }
    else if(action === ACTIONS.scene) {
        pi = new ScenePI(inUUID, language, streamDeckVersion, pluginVersion, isEncoder);
    }
    else if(action === ACTIONS.brightnessRel) {
        pi = new BrightnessRelPI(inUUID, language, streamDeckVersion, pluginVersion, isEncoder);
    }
    else if(action === ACTIONS.temperatureRel) {
        pi = new TemperatureRelPI(inUUID, language, streamDeckVersion, pluginVersion, isEncoder);
    } else if(action === ACTIONS.debug) {
        pi = new DebugPi(inUUID, language, streamDeckVersion, pluginVersion, isEncoder);
    }

    pi._action = action;

    websocket.onmessage = msg => {
        // Received message from Stream Deck
        let jsonObj = JSON.parse(msg.data);
        let event = jsonObj[ 'event' ];
        let jsonPayload = jsonObj[ 'payload' ];

        if(event === 'didReceiveGlobalSettings') {
            // Set global plugin settings
            Object.assign(globalSettings, jsonPayload[ 'settings' ]);
            window.globalSettings = globalSettings;
            installSettingsTransferOption();
            _dbg_loadLightsInfo();
            activateDebugExtensions();
        }
        else if(event === 'didReceiveSettings') {
            settings = jsonPayload[ 'settings' ];
            dbg("'didReceiveSettings' received", event, settings, jsonObj);
        }
        else if(event === 'sendToPropertyInspector') {
            // Forward bridge check results to setup window if it exists
            if(jsonPayload?.event === 'bridgeCheckResult' && setupWindow && !setupWindow.closed) {
                setupWindow.postMessage(jsonPayload, '*');
            }
            
            // Forward pairing results to setup window
            if(jsonPayload?.event === 'pairBridgeResult') {
                // Dispatch event to property inspector document
                document.dispatchEvent(new CustomEvent('pairBridgeResult', { detail: jsonPayload }));
                
                // Forward to setup window if open
                if (setupWindow && !setupWindow.closed) {
                    setupWindow.postMessage(jsonPayload, '*');
                }
            }
            
            // Save global cache
            cache = jsonPayload;
            // SAFEDCACHE = structuredClone(cache);
            discoveredBridges = jsonPayload[ 'discoveredBridges' ] || [];
            _rawData = jsonPayload[ '_raw' ] || [];
            delete jsonPayload[ 'discoveredBridges' ];
            delete jsonPayload[ '_raw' ];

            handleSettingsContent();

            // console.log('Global cache received by sendToPropertyInspector', pi, { cache, discoveredBridges });
            // Load bridges and lights
            const loadedBridges = pi.loadBridges();
            if(loadedBridges.length && typeof pi.init === 'function') {
                pi.colors = info.colors;
                pi.init(info.colors);
            }
        }
    };
}

function handleSettingsContent() {
    const hasCache = cache && Object.keys(cache).length;
    if(hasCache) {
        document.getElementById('bridgenotfound').classList.add('hidden');
    } else {
        document.getElementById('bridgenotfound').classList.remove('hidden');
    }
}

function activateClickableSpan(inp, callback) {
    inp.parentNode.querySelectorAll('.clickable').forEach(e => {
        e.onclick = () => {
            const tmpValue = Number(e.getAttribute('value'));
            if(inp && tmpValue !== undefined) {
                inp.value = tmpValue;
                if(callback) callback(inEvent = { target: inp });
            }
        };
    });
}

function createStepsOptions(defaultStep = 5) {
    const steps = isEncoder ? [ 1, 2, 5, 10, 20, 50 ] : [ -50, -20, -10, -5, -2, -1, 1, 2, 5, 10, 20, 50 ];
    // const steps = stepsArray || (isEncoder ? [ 1, 2, 5, 10, 20, 50 ] : [ -50, -20, -10, -5, -2, -1, 1, 2, 5, 10, 20, 50 ]);
    if(!steps.includes(defaultStep)) {
        steps.push(defaultStep);
        steps.sort((a, b) => a - b);
    }
    // const closestNumberStep = closestNumber(defaultStep, steps);
    // if(closestNumberStep !== defaultStep) {
    //     defaultStep = closestNumberStep;
    //     instance.saveSettings()
    // };

    return steps.map((step) => `<option ${defaultStep == step ? 'selected' : ''} value="${step}">${step}</option>`).join('');
}