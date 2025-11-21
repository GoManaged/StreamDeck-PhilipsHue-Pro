/**
@file      scenePI.js
@brief     Philips Hue Plugin
@copyright (c) 2019, Corsair Memory, Inc.
@license   This source code is licensed under the MIT-style license found in the LICENSE file.
*/

function ScenePI(inContext, inLanguage, inStreamDeckVersion, inPluginVersion) {
    // Init ScenePI
    let instance = this;

    // Inherit from PI
    PI.call(this, inContext, inLanguage, inStreamDeckVersion, inPluginVersion);

    // Hide lights from light select
    document.getElementById('lights').style.display = 'none';

    // Remove groups label from lights select
    // let groups = document.getElementById('groups');
    // let groupsChildren = document.getElementById('groups').children;
    // let lightSelect = document.getElementById('light-select');

    // lightSelect.removeChild(groups);
    // lightSelect.appendChild(groupsChildren[ 0 ]);

    // Before overwriting parent method, save a copy of it
    let piLocalize = this.localize;

    // Localize the UI
    this.localize = () => {
        // Call PIs localize method
        piLocalize.call(instance);

        // Localize the scene select
        document.getElementById('lights-label').innerHTML = instance.localization[ 'Group' ];
        document.getElementById('scene-label').innerHTML = instance.localization[ 'Scene' ];
        document.getElementById('no-scenes').innerHTML = instance.localization[ 'NoScenes' ];
    };

    // Add scene select
    document.getElementById('placeholder').innerHTML = `
        <div class='sdpi-item'>
          <div class='sdpi-item-label' id='scene-label'></div>
          <select class='sdpi-item-value select' id='scene-select'>
            <option id='no-scenes' value='no-scene'></option>
          </select>
        </div>
    `;
    // console.log('SCENEPI');
    // this.activateSettingsElement('#showSceneColorTags');

    // Add event listener
    document.getElementById('scene-select').addEventListener('change', sceneChanged);

    // Scenes changed
    function sceneChanged(inEvent) {
        console.log('sceneChanged', inEvent.target.value);
        if(inEvent.target.value === 'no-scenes') {
            // do nothing
        }
        else {
            // Save the new scene settings
            settings.scene = inEvent.target.value;
            instance.saveSettings();

            // Inform the plugin that a new scene is set
            instance.sendToPlugin({
                piEvent: 'valueChanged',
            });
        }
    }

    const getGroupedLightFromRoomOrZone = (groupedLightArr, device) => {
        if(!device?.services) return undefined;
        return groupedLightArr?.find((group) => group.id === device.services?.find((service) => service.rtype === "grouped_light")?.rid);
    };

    // Show all scenes
    this.loadScenes = () => {

        // Check if any bridge is configured
        if(!('bridge' in settings)) {
            return;
        }

        // Check if the configured bridge is in the cache
        if(!(settings.bridge in cache)) {
            return;
        }

        // Find the configured bridge
        let bridgeCache = cache[ settings.bridge ];
        const noScenes = document.getElementById('no-scenes');
        // noScenes.innerHTML = instance.localization[ 'NoScenes' ];

        // Check if any light is configured

        // if (!('light' in settings)) {
        //     return;
        // }

        // Check if the light was set to a group
        // if (!(settings.light.indexOf('g-') !== -1)) {
        //     return;
        // }

        // Check if the configured group is in the cache
        // if (!(settings.light in bridgeCache.groups)) {
        //     return;
        // }

        // Find the configured group

        const type = settings.type;

        let grouped_light = bridgeCache.grouped_light?.[ settings.id ];
        if(!grouped_light && bridgeCache.grouped_light) {
            grouped_light = Object.values(bridgeCache.grouped_light).find(d => d.owner.rid == settings.id);
        }
        if(!grouped_light && bridgeCache.grouped_light) {
            let roomOrZone;
            let grouped_light_from_room_or_zone;

            if(type && settings.id) {
                roomOrZone = bridgeCache[ type ]?.[ settings.id ];
            }
            if(roomOrZone) {
                const grouped_lights_arr = Object.values(bridgeCache.grouped_light);
                grouped_light_from_room_or_zone = grouped_lights_arr?.length && getGroupedLightFromRoomOrZone(grouped_lights_arr, roomOrZone);
            }

            if(grouped_light_from_room_or_zone) {
                grouped_light = grouped_light_from_room_or_zone;
                settings.id = grouped_light.id;
                settings.type = 'grouped_light';
            }
        }

        // Remove previously shown scenes
        let scenes = document.getElementsByClassName('scenes');
        while(scenes.length > 0) {
            scenes[ 0 ].parentNode.removeChild(scenes[ 0 ]);
        }

        // data sent from the plugin should contain the grouped_light object
        if(!grouped_light) {
            return;
        }

        // data sent from the bridge should have scene objects
        const scenesFromBridge = bridgeCache[ 'scene' ];
        if(!scenesFromBridge) {
            return;
        }

        // find the group that contains the scene
        let groupId = grouped_light.group?.id || grouped_light.owner?.rid;
        const a = Object.values(scenesFromBridge);
        const b = a[ 0 ];
        const s = settings.scene;
        const scenes_cache = Object.values(scenesFromBridge).filter(scn => scn.group?.rid == groupId || scn.group?.id == groupId);
        console.log('groupId', groupId);
        Object.values(scenesFromBridge).forEach((scene) => {
            console.log(groupId, s, scene.id, scene.group?.rid, scene.group?.id, scene._owner?.id, scene._owner?.rid, scene._owner?.id);
        });

        // At this point we should have scenes
        const hasScenes = Object.keys(scenes_cache).length > 0;

        // Check if the group has at least one scene
        if(hasScenes) {
            // Hide the 'No Scenes' option
            noScenes.style.display = 'none';

            // Sort the scenes alphabetically
            let sceneIDsSorted = Object.keys(scenes_cache).sort((a, b) => {
                return scenes_cache[ a ].name.localeCompare(scenes_cache[ b ].name);
            });

            // Add the scenes
            sceneIDsSorted.forEach((inSceneID) => {
                // Add the scene
                let scene = scenes_cache[ inSceneID ];
                let option = `<option value="${scene.id}" class="scenes">${scene.name}</option>`;
                noScenes.insertAdjacentHTML('beforebegin', option);
            });
        }
        else {
            // Show the 'No Scenes' option
            noScenes.style.display = 'block';
        }
        window.scenes_cache = scenes_cache;
        window.sid = settings.scene;
        const hasThisScene = scenes_cache?.find(s => s.id == sid);

        if((!hasThisScene || settings.scene == undefined || settings.scene.length === 0) && scenes_cache.length > 0) {
            settings.scene = scenes_cache[ 0 ].id;
        }
        // Check if scene is already setup
        if(settings.scene !== undefined && settings.scene.length > 0) {
            // Check if the configured scene is in this group
            const found = scenes_cache.find(scn => scn.id === settings.scene);
            if(!found || !hasScenes) {
                document.getElementById('scene-select').value = 'no-scene';
                return;
            }
            /* show the scene select and keep the previous scene?
            This might lead to a situation where the scene is not available anymore
            and the user ends up with an incomplete action.
            
            const sceneSelect = document.getElementById('scene-select');
            sceneSelect.style.fontStyle = 'normal';
            sceneSelect.style.color = 'var(--sdpi-color)';

            if(!found) {
                if(hasScenes) {
                    const what = instance.localization[ 'NotFound' ].replace('%s', instance.localization[ 'Scene' ]);                    
                    sceneSelect.style.fontStyle = 'italic';
                    sceneSelect.style.color = '#AA9977';
                    noScenes.textContent = what;
                    sceneSelect.value = 'no-scene';
                }
                return;
            }
            */
            this.saveSettings(settings);
            // if(!(settings.scene in scenes_cache)) {
            //     return;
            // }

            // Select the currently configured scene
            document.getElementById('scene-select').value = settings.scene;
        }
    };
};

function initCarousel() {
    document.querySelectorAll('.sdpi-item [type=carousel]').forEach((e, i, a) => {
        var m = e.querySelector('img');
        e.data = {
            currentOffset: 0,
            visibleCards: 3,
            scrollDistance: m ? m.clientWidth + 10 : 70,
            numCards: e.querySelectorAll('.card-carousel--card').length,
            leftNav: e.querySelectorAll('.card-carousel--nav__left'),
            rightNav: e.querySelectorAll('.card-carousel--nav__right'),
            atStart: true,
            atEnd: false
        };

        e.end = function() {
            return e.data.currentOffset <= (e.data.scrollDistance * -1) * (e.data.numCards - e.data.visibleCards);
        };

        const cards = e.querySelector('.card-carousel-cards');

        e.move = function(direction) {
            if(direction === 1 && !this.data.atEnd) {
                this.data.currentOffset -= this.data.scrollDistance;
            } else if(direction === -1 && !this.data.atStart) {
                this.data.currentOffset += this.data.scrollDistance;
            }

            if(cards) {
                cards.setAttribute('style', `transform:translateX(${this.data.currentOffset}px)`);
                this.data.atStart = this.data.currentOffset === 0;
                this.data.atEnd = this.end();
                this.data.leftNav.forEach((ctl) => {
                    if(!this.data.atStart) ctl.removeAttribute('disabled');
                    else ctl.setAttribute('disabled', this.data.atStart);
                });
                this.data.rightNav.forEach((ctl) => {
                    if(!this.data.atEnd) ctl.removeAttribute('disabled');
                    else ctl.setAttribute('disabled', this.data.atEnd);
                });
            }
        };

        e.data.leftNav.forEach((nl) => {
            nl.onclick = function() {
                e.move(-1);
            };
        });

        e.data.rightNav.forEach((nl) => {
            nl.onclick = function() {
                e.move(1);
            };
        });

        e.querySelectorAll('.card-carousel--card').forEach((crd, idx) => {
            crd.onclick = function(evt) {
                handleSdpiItemChange(crd, idx);
            };
        });
    });
};