/**
@file      utils.js
@brief     Philips Hue Plugin
@copyright (c) 2019, Corsair Memory, Inc.
@license   This source code is licensed under the MIT-style license found in the LICENSE file.
*/

// Register the plugin or PI
function registerPluginOrPI(inEvent, inUUID) {
    if(websocket) {
        websocket.send(JSON.stringify({
            event: inEvent,
            uuid: inUUID,
        }));
    }
}

// Save settings
function saveSettings(inAction, inUUID, inSettings) {
    if(DEBUGBLOCKSAVING) {
        console.warn('DEBUGBLOCKSAVING is active... REMOVE IT!!')
        return;
    };
    const o = JSON.stringify({
        action: inAction,
        event: 'setSettings',
        context: inUUID,
        payload: inSettings,
    });
    // console.log('saveSettings', inSettings)
    if(websocket) {
        websocket.send(JSON.stringify({
            action: inAction,
            event: 'setSettings',
            context: inUUID,
            payload: inSettings,
        }));
    }
}

// Save global settings
function saveGlobalSettings(inUUID) {
    if(DEBUGBLOCKSAVING) {
        console.warn('DEBUGBLOCKSAVING is active... REMOVE IT!!')
        return;
    };
    if(websocket) {
        websocket.send(JSON.stringify({
            event: 'setGlobalSettings',
            context: inUUID,
            payload: globalSettings,
        }));
    }
}

// Request global settings for the plugin
function requestGlobalSettings(inUUID) {
    if(websocket) {
        websocket.send(JSON.stringify({
            event: 'getGlobalSettings',
            context: inUUID,
        }));
    }
}

// Log to the global log file
function logToFile(inMessage) {
    // Log to the developer console
    let timeString = new Date().toLocaleString();
    // Log to the Stream Deck log file
    if(websocket) {
        websocket.send(JSON.stringify({
            event: 'logMessage',
            payload: {
                message: inMessage,
            },
        }));
    }
}

const log = console.log.bind(
    console,
    '%c [HUE]',
    'color: #66c',
);

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// const debug = true;
// Object.defineProperty(this, "log", {
//   get: function () {
//     return debug ? console.log.bind(window.console, test(), '[DEBUG]') : function(){};
//    }
// });


const debounce = (callback, time = 800) => {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => callback(...args), time);
    };
};

// Show alert icon on the key
function showAlert(inUUID) {
    if(websocket) {
        websocket.send(JSON.stringify({
            event: 'showAlert',
            context: inUUID,
        }));
    }
}

// Set the state of a key
function setState(inContext, inState) {
    if(websocket) {
        websocket.send(JSON.stringify({
            event: 'setState',
            context: inContext,
            payload: {
                state: inState,
            },
        }));
    }
}

// Set data to PI
function sendToPropertyInspector(inAction, inContext, inData) {
    if(websocket) {
        websocket.send(JSON.stringify({
            action: inAction,
            event: 'sendToPropertyInspector',
            context: inContext,
            payload: inData,
        }));
    }
}

// Set data to plugin
function sendToPlugin(inAction, inContext, inData) {
    if(websocket) {
        websocket.send(JSON.stringify({
            action: inAction,
            event: 'sendToPlugin',
            context: inContext,
            payload: inData,
        }));
    }
}

// Send feedback to the Stream Deck+ panel (SD+)
function setFeedback(inContext, inPayload) {
    if(websocket) {
        websocket.send(JSON.stringify({
            event: 'setFeedback',
            context: inContext,
            payload: inPayload,
        }));
    }
}

// Load the localizations
function getLocalization(inLanguage, inCallback) {
    let url = `../${inLanguage}.json`;
    let xhr = new XMLHttpRequest();
    xhr.open('GET', url, true);

    xhr.onload = () => {
        if(xhr.readyState === XMLHttpRequest.DONE) {
            let data = null;
            try {
                data = JSON.parse(xhr.responseText);
                let localization = data[ 'Localization' ];
                inCallback(true, localization);
            }
            catch(e) {
                console.log('Error parsing the localizations.', e, data);
                inCallback(false, 'Localizations is not a valid json.');
            }
        }
        else {
            inCallback(false, 'Could not load the localizations.');
        }
    };

    xhr.onerror = () => {
        inCallback(false, 'An error occurred while loading the localizations.');
    };

    xhr.ontimeout = () => {
        inCallback(false, 'Localization timed out.');
    };

    xhr.send();
}


const getProp = (jsn, str, defaultValue, sep = '.') => {
    const arr = str.split(sep);
    return arr.reduce((obj, key) => (obj && obj.hasOwnProperty(key) && obj.key !== null ? obj[ key ] : defaultValue), jsn);
};

const setProp = (obj, path, value) => {
    const [ head, ...rest ] = path.split('.');
    if(!obj[ head ]) obj[ head ] = {};
    !rest.length ? obj[ head ] = value : setProp(obj[ head ], rest.join('.'), value);
    return obj;
};

const removeProp = (obj, path) => {
    const [ head, ...rest ] = path.split('.');
    if(!obj[ head ]) return;
    if(!rest.length) {
        delete obj[ head ];
    } else {
        removeProp(obj[ head ], rest.join('.'));
    }
    return obj;
};

const objectHelper = {
    get(what, defaultValue) {
        // if no parameter is passed, return the entire config
        if(!what) return this;
        return this.getProp(what, defaultValue);
    },
    getProp(str, defaultValue, sep = '.') {
        return getProp(this, str, defaultValue, sep);
    },
    set(what, value) {
        if(typeof what === 'object') {
            Object.entries(what).forEach(([ key, value ]) => this.setProp(key, value));
        } else if(typeof what === 'string') {
            this.setProp(what, value);
        }
        return this;
    },
    setProp(path, value) {
        return setProp(this, path, value);
    },
    removeProp(path) {
        return removeProp(this, path);
        // const arr = path.split('.');
        // const key = arr.pop();
        // const obj = arr.reduce((obj, key) => obj[ key ], this);
        // delete obj[ key ];
        // return this;
    }
};

const Utils = {};
Utils.debounce = function(func, wait = 100) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
            func.apply(this, args);
        }, wait);
    };
};


Utils.throttle = function(fn, threshold = 250, context) {
    let last, timer;
    return function() {
        var ctx = context || this;
        var now = new Date().getTime(),
            args = arguments;
        if(last && now < last + threshold) {
            clearTimeout(timer);
            timer = setTimeout(function() {
                last = now;
                fn.apply(ctx, args);
            }, threshold);
        } else {
            last = now;
            fn.apply(ctx, args);
        }
    };
};

Utils.capitalize = function(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
};

Utils.minmax = function(v = 0, min = 0, max = 100) {
    return Math.min(max, Math.max(min, v));
};

Utils.percent = (value, min, max) => {
    return ((value - min) / (max - min)) * 100;
};

Utils.stringToHTML = function(html, all = false) {
    var template = document.createElement('template');
    template.innerHTML = html.trim();
    return all ? template.content : template.content.firstChild;
};

Utils.removeChildren = function(e) {
    //e.firstElementChild or e.lastElementChild can be used.
    let child = e.firstElementChild;
    while(child) {
        e.removeChild(child);
        child = e.lastElementChild;
    };
};

const fetchData = async (file, type) => {
    const defaultReturn = type === 'json' ? {} : '';
    if(!file) {
        return defaultReturn;
    }
    const reponse = await fetch(file).catch(err => {
        console.log('fetchData', err.message);
    });

    if(!reponse) {
        return defaultReturn;
    }

    if(type === 'json') {
        return reponse.json();
    }
    return reponse.text();
};