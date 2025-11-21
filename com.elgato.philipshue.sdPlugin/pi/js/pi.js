/**
@file      pi.js
@brief     Philips Hue Plugin
@copyright (c) 2019, Corsair Memory, Inc.
@license   This source code is licensed under the MIT-style license found in the LICENSE file.
*/
const ACTIONS = {
    power: 'com.elgato.philipshue.power',
    color: 'com.elgato.philipshue.color',
    cycle: 'com.elgato.philipshue.cycle',
    brightness: 'com.elgato.philipshue.brightness',
    temperature: 'com.elgato.philipshue.temperature',
    brightnessRel: 'com.elgato.philipshue.brightness-rel',
    temperatureRel: 'com.elgato.philipshue.temperature-rel',
    scene: 'com.elgato.philipshue.scene',
    sceneadjust: 'com.elgato.philipshue.sceneadjust',
    multiState: 'com.elgato.philipshue.multi-state',
    debug: 'com.elgato.philipshue.debug',
    // brightnessset: 'com.elgato.philipshue.brightness-set',
    // temperatureset: 'com.elgato.philipshue.temperature-set',
};

const showHideElement = (id, tof) => {
    const el = document.getElementById(id);
    if(el) {
        el.style.display = tof ? 'block' : 'none';
    }
};

function PI(inContext, inLanguage, inStreamDeckVersion, inPluginVersion) {
    // Init PI
    let instance = this;
    // const dbg = console.log.bind(console, '%c[pi.js] ', 'color:#FF6633');
    const values = [ 1, 2, 3, 4, 5, 10 ];
    this.getEncoderOptions = (settingsValue, forEncoder) => {
        const selectedIndex = values.indexOf(Number(settingsValue));
        return forEncoder === true ? `<div type="select" class="sdpi-item">
    <div class="sdpi-item-label" id="scaleticks-label"></div>
    <select id="scaleticks-input" class="sdpi-item-value select" selectedIndex="${selectedIndex}">
      ${values.map((value, index) => `<option value="${value}" ${index === selectedIndex ? 'selected' : ''}>${value}x</option>`).join('')}
  </select>
    </select>
  </div>`: '';
    };

    window.pi = this;

    this.activateSettingsElement = (selector) => {
        const settingsEl = document.querySelector(`${selector} > input`);
        if(settingsEl) {
            const settingsProperty = selector.replace(/^#/, '');
            settingsEl.parentElement?.classList.remove('hidden');
            settingsEl.checked = settings[ settingsProperty ] !== false;
            settingsEl.addEventListener('click', e => {
                console.log('click:shiftKey', window.shiftKey);
                if(window.shiftKey) {
                    this.sendToPlugin({ piEvent: 'shiftKey', value: e.target.checked == true, property: settingsProperty, altKey: window.altKey, shiftKey: window.shiftKey });
                    e.preventDefault();
                    e.stopPropagation();
                }
            });
            settingsEl.addEventListener('change', e => {
                console.log('ALTKEY', window.altKey, e.target.checked);
                // if(window.shiftKey) {
                //     this.sendToPlugin({ piEvent: 'shiftKey', value: e.target.checked == true, property: settingsProperty, altKey: window.altKey, shiftKey: window.shiftKey });
                // }
                if(window.altKey) {
                    this.sendToPlugin({ piEvent: 'altKey', value: e.target.checked == true, property: settingsProperty, altKey: window.altKey, shiftKey: window.shiftKey });
                }

                settings[ settingsProperty ] = e.target.checked; // settings are global
                this.saveSettings();
            });
        }
    };

    this._action = '';

    // Public localizations for the UI
    this.localization = {};
    // Add event listener
    document.getElementById('bridge-select').addEventListener('change', bridgeChanged);
    document.getElementById('light-select').addEventListener('change', lightsChanged);
    // show archetypes on key-icons (for all types, except encoder)
    if(isEncoder) {
        document.getElementById('multi-items').style.display = 'none';
    } else {
        this.activateSettingsElement('#showArchetype');
        this.activateSettingsElement('#useColor');
    }

    this.activateMiniSliderCheckBox = () => {
        this.activateSettingsElement('#showMiniSlider');
    };

    document.addEventListener('saveBridge', setupCallback);
    
    // Handle bridge check requests from setup window
    const checkBridgeHandler = (evt) => {
        console.log('[pi.js] checkBridgeIP event received:', evt.detail);
        const { ip, checkId } = evt.detail;
        
        console.log('[pi.js] Sending checkBridgeIP to plugin backend via sendToPlugin');
        sendToPlugin(getAction(), inContext, {
            piEvent: 'checkBridgeIP',
            ip: ip,
            checkId: checkId
        });
        console.log('[pi.js] checkBridgeIP sent to backend');
    };
    
    console.log('[pi.js] Adding checkBridgeIP event listener to document');
    document.addEventListener('checkBridgeIP', checkBridgeHandler);
    
    // Handle pairing requests from setup window  
    const pairBridgeHandler = (evt) => {
        const { ip, bridgeId, protocol, pairId } = evt.detail;
        
        sendToPlugin(getAction(), inContext, {
            piEvent: 'pairBridge',
            ip: ip,
            bridgeId: bridgeId,
            protocol: protocol,
            pairId: pairId
        });
    };
    
    document.addEventListener('pairBridge', pairBridgeHandler);
    
    // Handle pairing results from backend
    document.addEventListener('pairBridgeResult', (evt) => {
        if (evt.detail.success) {
            // Pairing successful - add the bridge
            const bridgeData = {
                id: evt.detail.bridgeId,
                ip: evt.detail.ip,
                username: evt.detail.username,
                bridgeid: evt.detail.bridgeId.toUpperCase()
            };
            
            instance.sendToPlugin({ 
                piEvent: 'bridgeAdded', 
                value: bridgeData 
            });
        }
    });

    // Load the localizations
    getLocalization(inLanguage, (inStatus, inLocalization) => {
        if(inStatus) {
            // Save public localization
            instance.localization = inLocalization[ 'PI' ];
            // Localize the PI
            instance.localize();
        }
        else {
            log(inLocalization);
        }
    });

    // Localize the UI
    this.localize = () => {
        // Check if localizations were loaded
        if(instance.localization == null) {
            return;
        }
        // Save the localization globally, because we need it later (and this is the quickes way to get it there)
        window.localization = instance.localization;

        // Localize the bridge select
        document.getElementById('bridge-label').innerHTML = instance.localization[ 'Bridge' ];
        document.getElementById('no-bridges').innerHTML = instance.localization[ 'NoBridges' ];
        document.getElementById('add-bridge').innerHTML = instance.localization[ 'AddBridge' ] + '...';
        document.getElementById('remove-bridge').innerHTML = instance.localization[ 'RemoveBridge' ] + '...';

        // Localize the light and group select
        document.getElementById('lights-label').innerHTML = instance.localization[ 'Lights' ];
        document.getElementById('lights').label = instance.localization[ 'LightsTitle' ];
        document.getElementById('no-lights').innerHTML = instance.localization[ 'NoLights' ];
       
   
        const localizeEl = (id, key, setHTML = false) => {
            const el = document.querySelector(id);
            if(el != null) {
                if(setHTML) {
                    el.innerHTML = `<span></span>${instance.localization[ key ] || key}`;
                } else {
                    el.label = instance.localization[ key ] || key;                    
                }
            }
        };

        if(includeGroups) {
            document.getElementById('no-groups').innerHTML = instance.localization[ 'NoGroups' ];
            localizeEl('#groups', 'Groups', false);
        } else {
            document.getElementById('groups').remove();
        }
       
        localizeEl('#show-label', 'Show', false);
        localizeEl('#rooms', 'Rooms', false);
        localizeEl('#zones', 'Zones', false);

        localizeEl('#showArchetype > label', 'Mini-Icon', true);
        localizeEl('#useColor > label', 'Color',true);
        localizeEl('#showMiniSlider > label', 'Mini-Slider', true);
        localizeEl('#showColorTags > label', 'Color-Tags', true);
    };

    // Show all paired bridges
    this.loadBridges = () => {
        // Remove previously shown bridges
        let bridges = document.getElementsByClassName('bridges');
        availableBridges = [];

        while(bridges.length > 0) {
            bridges[ 0 ].parentNode.removeChild(bridges[ 0 ]);
        }
        const hasConnectedBridge = Object.values(cache).some(b => b.connected);
        // Check if any bridge is paired
        if(Object.keys(cache).length > 0) {
            // Hide the 'No Bridges' option
            document.getElementById('no-bridges').style.display = 'none';

            // Sort the bridges alphabetically
            let bridgeIDsSorted = Object.keys(cache).sort((a, b) => {
                return cache[ a ].name.localeCompare(cache[ b ].name);
            });

            // Add the bridges
            bridgeIDsSorted.forEach(inBridgeID => {
                let connected = cache[ inBridgeID ].connected === true;
                if(connected) {
                    availableBridges.push(cache[ inBridgeID ]);
                }
                // Add the group
                let option = `
                  <option value='${inBridgeID}' class='bridges ${connected ? '' : 'disabled'}' >${connected ? cache[ inBridgeID ].name : `Bridge ${cache[ inBridgeID ].ip} not connected`}</option>
                `;
                document.getElementById('no-bridges').insertAdjacentHTML('beforebegin', option);
                //TODO: following is a big hack to make the Qt dropdown to look a little bit less bad
                const disabledOption = `<option disabled="" class="noline"></option>`;
                document.getElementById('no-bridges').insertAdjacentHTML('beforebegin', disabledOption);
            });
            // if there's no bridge in settings, just put the first found bridge there
            if(settings.bridge === undefined) {
                if(availableBridges.length) {
                    settings.bridge = availableBridges[ 0 ].id;
                } else if(bridgeIDsSorted?.length) {
                    settings.bridge = bridgeIDsSorted[ 0 ].id;
                }
            }
            // Check if the bridge is already configured
            if(settings.bridge !== undefined) {
                // check if bridge is in settings, but not amongst found bridges
                if(bridgeIDsSorted.indexOf(settings.bridge) === -1) {
                    let option = `<option value="${settings.bridge}" class="bridges notfound">[ ${settings.bridge} not found]</option>`;
                    document.getElementById('no-bridges').insertAdjacentHTML('beforebegin', option);
                }
                // Select the currently configured bridge
                const el = document.getElementById('bridge-select');
                el.dataset.previousSelectedIndex = el.selectedIndex;
                el.dataset.previousSelectedValue = settings.bridge;
                el.value = settings.bridge;
            }

            if(availableBridges.length || !hasConnectedBridge) {
                if(checkConnectedBridge() !== undefined) {
                    loadLights();
                };
                // } else {
                //     document.getElementById('notconnected').classList.remove('hidden');
            }

            document.getElementById('notconnected').classList.add('hidden');
            // dbg('loadBridges done', settings);
            // Load the lights
            // loadLights();
        }
        else {
            // Show the 'No Bridges' option
            document.getElementById('no-bridges').style.display = 'block';
        }

        // Show PI
        document.getElementById('pi').style.display = 'block';
        return availableBridges;
    };

    // Show all lights
    function loadLights() {
        const light_prop = 'id';
        let isManualEvent = true;
        // Check if any bridge is configured
        if(!('bridge' in settings)) {
            return;
        }

        // Check if the configured bridge is in the cache
        if(!(settings.bridge in cache)) {
            return;
        }

        let requireTemperature = instance instanceof CyclePI || instance instanceof ColorPI || instance instanceof TemperaturePI;
        let requireDimming = instance instanceof BrightnessPI || instance instanceof BrightnessRelPI;

        // Find the configured bridge
        let bridgeCache = cache[ settings.bridge ];
        const lights_cache = bridgeCache.light || {};

        // Remove previously shown lights
        let lights = document.getElementsByClassName('lights');
        while(lights.length > 0) {
            lights[ 0 ].parentNode.removeChild(lights[ 0 ]);
        }

        let addedLights = [];

        // instance instanceof ScenePI
        const showLights = !(instance instanceof ScenePI) && Object.keys(lights_cache).length > 0;
        showHideElement('lights', showLights);

        // Check if the bridge has at least one light
        if(showLights) {
            // Hide the 'No Light' option
            document.getElementById('no-lights').style.display = 'none';

            // Sort the lights alphabetically
            let lightIDsSorted = Object.keys(lights_cache).sort((a, b) => {
                return lights_cache[ a ].name.localeCompare(lights_cache[ b ].name);
            });

            // console.log('lightIDsSorted', lightIDsSorted);

            // Add the lights
            lightIDsSorted.forEach(inLightID => {
                let light = lights_cache[ inLightID ];
                // console.log('light', inLightID, light.name, light.capabilities, light);
                // Check if this is a color action and the lights supports colors
                // if(!(requireTemperature && light.temperature == null && light.color == null)) {
                if(requireDimming && light.dimming === undefined) {
                    return;
                }

                if(requireTemperature && (light.color === undefined && light.color_temperature === undefined)) {
                    return;
                }

                // if(!(requireTemperature && light.color_temperature == null && light.color == null)) {
                // if(!(requireTemperature && light.capabilities?.color_temperature)) {
                //     console.log(light.name, light.color_temperature, light.color, light.capabilities?.color_temperature);

                addedLights.push(light);
                // Add the light
                let option = `<option value='${light.id}' class='lights'>${light.name}</option>`;
                document.getElementById('no-lights').insertAdjacentHTML('beforebegin', option);
                // }
            });

            // no light in settings
            if(!settings.hasOwnProperty(light_prop) || settings[ light_prop ].length === 0) {
                if(addedLights.length) {
                    settings[ light_prop ] = addedLights[ 0 ].id;
                    // since we changed the light setting, we need to send the change event to the plugin
                    isManualEvent = false;
                }
            }
        }
        else {
            // Show the 'No Light' option
            document.getElementById('no-lights').style.display = 'block';
        }

        let groups_cache = [];
        if(includeGroups) {
            groups_cache = bridgeCache.grouped_light || [];
            groups_cache = Object.values(groups_cache).filter(v => v.owner.rtype !== 'bridge_home');

            // Remove previously shown groups
            let groups = document.getElementsByClassName('groups');
            while(groups.length > 0) {
                groups[ 0 ].parentNode.removeChild(groups[ 0 ]);
            }

            // Check if the bridge has at least one group
            if(Object.keys(groups_cache).length > 0) {
                // Hide the 'No Group' option
                document.getElementById('no-groups').style.display = 'none';

                // Sort the groups alphabetically
                let groupIDsSorted = Object.keys(groups_cache).sort((a, b) => {
                    return groups_cache[ a ].name.localeCompare(groups_cache[ b ].name);
                });

                // Add the groups
                groupIDsSorted.forEach(inGroupID => {
                    let group = groups_cache[ inGroupID ];
                    if(group.name != '') {
                        // Check if this is a color action and the lights supports colors
                        if(!(instance instanceof ColorPI && group.temperature == null && group.color == null)) {
                            // Add the group
                            let option = `<option value='${group.id}' class='groups' title="${group.id || ''}">${group.name}</option>`;
                            document.getElementById('no-groups').insertAdjacentHTML('beforebegin', option);
                        }
                    }
                });
            }
            else {
                // Show the 'No Group' option
                document.getElementById('no-groups').style.display = 'block';
            }
        }

        const rooms_cache = bridgeCache.room || [];

        // Remove previously shown groups
        let rooms = document.getElementsByClassName('rooms');
        while(rooms.length > 0) {
            rooms[ 0 ].parentNode.removeChild(rooms[ 0 ]);
        }

        showHideElement('rooms', Object.keys(rooms_cache).length > 0);
        // Check if the bridge has at least one group
        if(Object.keys(rooms_cache).length > 0) {
            // Hide the 'No Group' option
            document.getElementById('no-rooms').style.display = 'none';

            // Sort the groups alphabetically
            let groupIDsSorted = Object.keys(rooms_cache).sort((a, b) => {
                return rooms_cache[ a ].name.localeCompare(rooms_cache[ b ].name);
            });

            // Add the groups
            groupIDsSorted.forEach(inGroupID => {
                let group = rooms_cache[ inGroupID ];
                if(group.name != '') {
                    // Check if this is a color action and the lights supports colors
                    if(true || !(instance instanceof ColorPI && group.temperature == null && group.color == null)) {
                        // Add the group
                        let option = `<option value='${group.id}' class='rooms'>${group.name}</option>`;
                        document.getElementById('no-rooms').insertAdjacentHTML('beforebegin', option);
                    }
                }
            });
        }
        else {
            // Show the 'No Group' option
            document.getElementById('no-rooms').style.display = 'block';
        }

        const zones_cache = bridgeCache.zone || [];

        // Remove previously shown groups
        let zones = document.getElementsByClassName('zones');
        while(zones.length > 0) {
            zones[ 0 ].parentNode.removeChild(zones[ 0 ]);
        }

        showHideElement('zones', Object.keys(zones_cache).length > 0);
        // Check if the bridge has at least one group
        if(Object.keys(zones_cache).length > 0) {
            // Hide the 'No Group' option
            document.getElementById('no-zones').style.display = 'none';

            // Sort the groups alphabetically
            let groupIDsSorted = Object.keys(zones_cache).sort((a, b) => {
                return zones_cache[ a ].name.localeCompare(zones_cache[ b ].name);
            });

            // Add the groups
            groupIDsSorted.forEach(inGroupID => {
                let group = zones_cache[ inGroupID ];
                if(group.name != '') {
                    // Check if this is a color action and the lights supports colors
                    if(true || !(instance instanceof ColorPI && group.temperature == null && group.color == null)) {
                        // Add the group
                        let option = `<option value='${group.id}' class='zones'>${group.name}</option>`;
                        document.getElementById('no-zones').insertAdjacentHTML('beforebegin', option);
                    }
                }
            });
        }
        else {
            // Show the 'No Group' option
            document.getElementById('no-zones').style.display = 'block';
        }

        // const okToContinue = lights_cache.length > 0 || groups_cache.length > 0 || rooms_cache.length > 0 || zones_cache.length > 0;
        // Check if a light is already setup
        if(settings[ light_prop ] !== undefined) {
            // Check if the configured light or group is part of the bridge cache
            if(!(settings[ light_prop ] in lights_cache || settings[ light_prop ] in groups_cache || settings[ light_prop ] in rooms_cache || settings[ light_prop ] in zones_cache)) {
                console.warn('Light not found in cache', settings[ light_prop ], lights_cache, groups_cache, rooms_cache, zones_cache);
                const firstLight = Object.keys(lights_cache)[ 0 ];
                let newLightOrGroup = firstLight;
                if(includeGroups) {
                    // const firstGroup = Object.keys(groups_cache)[ 0 ];
                    const firstGroup = Object.values(groups_cache).find(g => g.owner.rtype !== 'bridge_home');
                    // const firstRoom = Object.keys(rooms_cache)[ 0 ];
                    // const firstZone = Object.keys(zones_cache)[ 0 ];
                    if(instance instanceof ScenePI) {
                        newLightOrGroup = firstGroup?.id || Object.keys(groups_cache)[ 0 ];
                    }
                }
                const o = findLightWithId(newLightOrGroup);
                if(o) {
                    settings.bridge = o.bridge;
                    settings.name = o.device.name;
                    settings.id = o.device.id;
                    settings.type = o.type;
                }
            }

            // Select the currently configured light or group
            document.getElementById('light-select').value = settings[ light_prop ];

            // const settings_id = settings[ light_prop ];
            // const lsel = document.getElementById('light-select');
            // const el = document.getElementById('light-select');
            // el.value = settings_id;
            // el.dataset.test = settings_id;

            // Dispatch light change event manually
            // So that the colorPI can set the correct color picker at initialization
            if(isManualEvent) {
                document.getElementById('light-select').dispatchEvent(new CustomEvent('change', { 'detail': { 'manual': true } }));
            } else {
                document.getElementById('light-select').dispatchEvent(new CustomEvent('change', { 'detail': undefined }));

            }
        }

        // If this is a scene PI
        if(instance instanceof ScenePI) {
            //Load the scenes
            instance.loadScenes();
        }
    }

    /* DEBUG */
    window.loadLights = loadLights;
    window.lightsChanged = lightsChanged;

    // Function called on successful bridge pairing
    function setupCallback(inEvent) {

        // Set bridge to the newly added bridge
        settings.bridge = inEvent.detail.id;
        setProp(globalSettings, 'lastChanged.bridge', inEvent.detail.id);
        instance.saveSettings();

        // Check if global settings need to be initialized
        if(globalSettings.bridges === undefined) {
            globalSettings.bridges = {};
        }

        const bridge = {
            ip: inEvent.detail.ip,
            id: inEvent.detail.id,
            username: inEvent.detail.username,
        };
        // Add new bridge to the global settings
        globalSettings.bridges[ inEvent.detail.id ] = bridge;

        saveGlobalSettings(inContext);

        instance.sendToPlugin({ piEvent: 'bridgeAdded', value: bridge });
    }

    function checkConnectedBridge() {
        const foundBridge = availableBridges.find(b => b.id == settings.bridge);
        if(foundBridge !== undefined) {
            document.getElementById('bridgenotfound').classList.add('hidden');
        } else {
            document.getElementById('bridgenotfound').classList.remove('hidden');
        }
        return foundBridge;
    }
    // Bridge select changed
    function bridgeChanged(inEvent) {
        const previousSelectedIndex = Number(inEvent.target.dataset.previousSelectedIndex);
        const previousSelectedValue = inEvent.target.dataset.previousSelectedValue;

        const idx = inEvent.target.selectedIndex;
        const value = inEvent.target.value;

        inEvent.target.dataset.previousSelectedIndex = idx;
        inEvent.target.dataset.previousSelectedValue = value;

        const closeWindowsButThisOne = (currentWindow) => {
            const windows = [ setupWindow, bridgeConfigWindow ];
            windows.forEach(w => {
                if(w && w !== currentWindow && !w.closed) {
                    w.close();
                }
            });
            return currentWindow ? currentWindow.closed : true;
        };
        if(value === 'test') {
            const winClosed = closeWindowsButThisOne(setupWindow);
            if(winClosed) {
                // Open setup window
                lightsWindow = window.open(`../setup/index.html?language=${inLanguage}&streamDeckVersion=${inStreamDeckVersion}&pluginVersion=${inPluginVersion}`);
            }
            // Select the first in case user cancels the setup
            inEvent.target.selectedIndex = 0;
        } else if(value === 'add') {
            const winClosed = closeWindowsButThisOne(setupWindow);
            if(winClosed) {
                // Open setup window
                setupWindow = window.open(`../setup/index.html?language=${inLanguage}&streamDeckVersion=${inStreamDeckVersion}&pluginVersion=${inPluginVersion}`);
            }
            // Select the first in case user cancels the setup
            inEvent.target.selectedIndex = 0;
        } else if(value === 'remove') {
            const winClosed = closeWindowsButThisOne(bridgeConfigWindow);
            DEBUGBLOCKSAVING = false;
            if(winClosed) {
                // Open bridgeConfigWindow window
                bridgeConfigWindow = window.open(`settings.html?language=${inLanguage}&streamDeckVersion=${inStreamDeckVersion}&pluginVersion=${inPluginVersion}`);
                setTimeout(() => {
                    bridgeConfigWindow.globalSettings = globalSettings;
                }, 10);

                const removeBridgeEl = document.getElementById('remove-bridge');
                console.log('removeBridgeEl', removeBridgeEl, cache);
                bridgeConfigWindow.addEventListener('pagehide', (e) => {
                    if(e.target.hidden) {
                        removeBridgeEl.removeAttribute('disabled');
                        document.querySelectorAll('.remove-bridge').forEach((el) => {
                            el.classList.remove('hidden');
                        });
                    } else {
                        removeBridgeEl.setAttribute('disabled', 'disabled');
                        document.querySelectorAll('.remove-bridge').forEach((el) => {
                            el.classList.add('hidden');
                        });
                    }
                });
            } else {
                bridgeConfigWindow.postMessage({ event: 'updateData', data: -1 }); ///TODO: +++andy add some comments
            }

            // Select the first in case user cancels the setup
            inEvent.target.selectedIndex = 0;
        } else if(value === 'no-bridges') {
            // If no bridge was selected, do nothing
        } else if(value === 'toggleActivateSettingsTransfer') {
            // If toggleActivateSettingsTransfer was selected, do nothing
            // setTimeout(() => {
            inEvent.target.selectedIndex = previousSelectedIndex;
            inEvent.target.value = previousSelectedValue;
            // }, 1000);
            toggleActivateSettingsTransfer();
        } else {
            settings.bridge = value;
            setProp(globalSettings, 'lastChanged.bridge', value);
            saveGlobalSettings(inContext);
            instance.loadBridges();
            instance.saveSettings();
            checkConnectedBridge();
        }
    }

    function findLightWithId(id) {
        for(const type of [ 'light', 'grouped_light', 'room', 'zone' ]) {
            for(const bridge in cache) {
                const types = cache[ bridge ][ type ];
                const device = types?.[ id ];
                if(device) {
                    return { device, bridge, type };
                }
            }
        }
    }

    // Light select changed
    function lightsChanged(inEvent) {

        if(inEvent.target.value === 'no-lights' || inEvent.target.value === 'no-groups' || inEvent.target.value === 'no-rooms' || inEvent.target.value === 'no-zones') {
            // If no light or group was selected, do nothing
        } else if(inEvent.detail !== undefined && inEvent.detail !== null) {
            // If the light was changed via code
            if(inEvent.detail.manual === true) {
                // do nothing
            }
        } else {
            // settings.light = inEvent.target.value;
            // settings.id = inEvent.target.value;
            // settings.name = '';
            const o = findLightWithId(inEvent.target.value);
            if(o) {
                settings.bridge = o.bridge;
                settings.name = o.device.name;
                settings.id = o.device.id;
                settings.type = o.type;
            }
            setProp(globalSettings, 'lastChanged.id', inEvent.target.value);
            setProp(globalSettings, 'lastChanged.name', settings.name);
            saveGlobalSettings(inContext);

            instance.saveSettings();

            // If this is a scene PI
            if(instance instanceof ScenePI) {
                //Load the scenes
                instance.loadScenes();
            }

            instance.sendToPlugin({
                piEvent: 'lightsChanged',
            });
        }
    }

    // Private function to return the action identifier
    function getAction() {
        let action;

        // Find out type of action
        if(instance instanceof PowerPI) {
            action = ACTIONS.power;
        }
        else if(instance instanceof ColorPI) {
            action = ACTIONS.color;
        }
        else if(instance instanceof CyclePI) {
            action = ACTIONS.cycle;
        }
        else if(instance instanceof BrightnessPI) {
            action = ACTIONS.brightness;
        }
        else if(instance instanceof TemperaturePI) {
            action = ACTIONS.temperature;
        }
        else if(instance instanceof BrightnessRelPI) {
            action = ACTIONS.brightnessRel;
        }
        else if(instance instanceof TemperatureRelPI) {
            action = ACTIONS.brightnessRel;
        }
        else if(instance instanceof ScenePI) {
            action = ACTIONS.scene;
        } else if(instance instanceof DebugPi) {
            action = ACTIONS.debug;
        }
        return instance._action === undefined ? action : instance._action;
        return action;
    }

    // Public function to save the settings
    this.saveSettings = () => {
        saveSettings(getAction(), inContext, settings);
    };

    // Public function to send data to the plugin
    this.sendToPlugin = inData => {
        sendToPlugin(getAction(), inContext, inData);
    };
}

function sendMessageToWindow(event, data) {
    const bc = setupWindow; // window.opener;
    if(!bc) return;
    // console.log('sendMessageToWindow', data);
    bc.postMessage({ event, data }, "*");
}

function updatedGlobalSettings(changedGlobalSettings) {
    globalSettings = changedGlobalSettings;
    pi.loadBridges();
    console.log('saveGlobalSettings', gUUID, changedGlobalSettings);
    saveGlobalSettings(gUUID);
}

function messageFromWindow(evt) {
    console.log("got message from window", evt.data?.event, evt.data);
    if(!evt.data) return;
    const event = evt.data.event;
    const data = evt.data.data;
    let id = evt.data.id;
    switch(event) {
        case 'opened':
            sendMessageToWindow('discoveredBridges', discoveredBridges);
            pi.sendToPlugin({ piEvent: 'discoverBridges', bridges: discoveredBridges });
            break;
        case 'discovery':

            break;
        case 'discoveredBridges':

            break;
        case 'updatePreview':

            break;
        case 'updateData':

            break;
        case 'updateGlobalSettings':
            console.log('********* updateGlobalSettings', data, evt.data);
            // updateGlobalSettings(data);
            break;
        case 'undoRemoveBridge':
            console.log('undoRemoveBridge:', removedCache);
            if(!id) {
                id = Object.keys(removedCache)[ 0 ];
                if(!id) {
                    bridgeConfigWindow.postMessage({ event: 'updateData', data: null });
                    return;
                };
            }
            if(removedCache[ id ]) {
                // restore the cache and the bridges
                cache[ id ] = removedCache[ id ].cache;
                globalSettings.bridges[ id ] = removedCache[ id ].globalSettings;
                updatedGlobalSettings(globalSettings);
                removedCache = {};
                bridgeConfigWindow.postMessage({ event: 'updateData', data: null });
            }
            break;
        case 'removeBridge':
            DEBUGBLOCKSAVING = false;
            console.log('removeBridge 1:', globalSettings);
            if(!evt.data.id) {
                console.error('removeBridge: no id');
                return;
            }
            if(globalSettings?.bridges?.hasOwnProperty(id)) {
                // const bridges = Object.values(globalSettings.bridges).filter((bridge) => bridge.id !== id);
                // console.log('potentially removeBridge:', id, 'bridges', bridges, 'pi', pi);

                const bridge = globalSettings.bridges[ id ];
                // save cache and bridges for undo
                removedCache[ id ] = {
                    cache: cache[ id ],
                    globalSettings: globalSettings.bridges[ id ],
                };
                // remove the entry from the cache and the bridges
                delete globalSettings.bridges[ id ];
                delete cache[ id ];
                updatedGlobalSettings(globalSettings);
                console.log('removeBridge 2:', bridge, globalSettings);
                // sendToEventBus({ event: 'bridgeRemoved', bridge });
                bridgeConfigWindow.postMessage({ event: 'updateData', data: removedCache });
                // pi.loadBridges();
            } else {
                console.error('removeBridge: bridge not found', id, globalSettings);
                bridgeConfigWindow.postMessage({ event: 'updateData', data: null });
            }
            break;
    }
};

window.addEventListener('message', messageFromWindow);

/* Transfer Settings */

function canInstallSettingsTransferOption() {
    return globalSettings.hasLegacyVersion == true;
    // we show the transfer settings option, if there are no bridges in the global settings
    if(!globalSettings.bridges || Object.keys(globalSettings.bridges).length === 0) {
        // and if the legacy Philips Hue plugin is installed
        return globalSettings.hasLegacyVersion == true;
    };
    return globalSettings.hasLegacyVersion == true;
}

function toggleActivateSettingsTransfer(option) {
    console.log('sending toggleActivateSettingsTransfer');
    pi.sendToPlugin({ piEvent: 'toggleActivateSettingsTransfer', bridges: globalSettings.bridges });
}

function installSettingsTransferOption() {
    if(!canInstallSettingsTransferOption()) return;
    // Add option to bridge-select element
    const bridgeSelect = document.getElementById('bridge-select');
    if(!bridgeSelect) return;
    const installSettingsTransferOption = Array.from(bridgeSelect.options).find(o => o.value == 'toggleActivateSettingsTransfer');
    if(installSettingsTransferOption) return; // already installed and the PI was updated from the plugin
    console.log('installSettingsTransferOption');

    const newOption = document.createElement('option');
    newOption.value = 'toggleActivateSettingsTransfer';
    newOption.text = localization[ 'Transfer Settings' ] || "Transfer Settings";

    //TODO:  following is a big hack to make the Qt dropdown to look a little bit less bad 
    const disabledOption = document.createElement('option');
    disabledOption.disabled = 'disabled';
    disabledOption.classList.add('noline');

    const disabledOption2 = disabledOption.cloneNode();
    bridgeSelect.appendChild(disabledOption);
    bridgeSelect.appendChild(newOption);
    bridgeSelect.appendChild(disabledOption2);
}

function _dbg_loadLightsInfo() {
    if(cache === undefined) return;
    if(_rawData === undefined) return;
    if(!globalSettings?.debug?.installPIDebugExtensions === true) {
        const debugItems = document.getElementById('debug-items');
        debugItems?.remove();
        return;
    }
    const debugMenu = document.getElementById('debug-menu');
    if(!debugMenu) return;
    debugMenu.selectedIndex = 0;
    debugMenu.onchange = (e) => {
        switch(e.target.value) {
            case 'data-info':
                console.log({ cache, _rawData });
                if(!dataWindow || dataWindow.closed) {
                    // Open lights window
                    dataWindow = window.open('./data.html');
                    if(dataWindow) {
                        dataWindow.cache = cache[ settings.bridge ];
                        dataWindow.rawData = _rawData.filter(r => r._bridge_id == settings.bridge);
                    }
                }
                break;
            case 'lights-info':
                if(!settings.bridge) {
                    alert('Please select a bridge first.');
                    return;
                }
                if(!lightsWindow || lightsWindow.closed) {
                    // Open lights window
                    lightsWindow = window.open('./lights.html');
                    if(lightsWindow) {
                        lightsWindow.cache = cache[ settings.bridge ];
                        lightsWindow.rawData = _rawData.filter(r => r._bridge_id == settings.bridge);
                    }
                }
                break;
            
            case 'exportIcon':
                console.log({ piEvent: 'exportIcon', settings });
                pi.sendToPlugin({ piEvent: 'exportIcon', settings });
                break;
            
            case 'restart':
                if(confirm('This will restart the plugin. Are you sure?')) {
                    console.log({ piEvent: 'restart', settings });
                    pi.sendToPlugin({ piEvent: 'restart', settings });
                } else {
                    // Do nothing!
                    console.log('Restart aborted....');
                }
                break;
        }
        debugMenu.selectedIndex = 0;
    };
    // const lightsInfoEl = document.getElementById('lights-info');
    // if(!lightsInfoEl) return;
    // lightsInfoEl.onclick = () => {
    //     if(!settings.bridge) {
    //         alert('Please select a bridge first.');
    //         return;
    //     }
    //     if(!lightsWindow || lightsWindow.closed) {
    //         // Open lights window
    //         lightsWindow = window.open('./lights.html');
    //         if(lightsWindow) {
    //             lightsWindow.cache = cache[ settings.bridge ];
    //             lightsWindow.rawData = _rawData.filter(r => r._bridge_id == settings.bridge);
    //         }
    //     }
    // };
}
function activateDebugExtensions() {
    const debugMenu = document.getElementById('debug-menu');
    // const exportIconEl = document.getElementById('export-icon');
    // if(!exportIconEl) return;
    // exportIconEl.onclick = () => {
    //     console.log({ piEvent: 'exportIcon', settings });
    //     pi.sendToPlugin({ piEvent: 'exportIcon', settings });
    // };
}
