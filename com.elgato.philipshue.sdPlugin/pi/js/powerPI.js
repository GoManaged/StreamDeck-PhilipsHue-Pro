/**
@file      powerPI.js
@brief     Philips Hue Plugin
@copyright (c) 2019, Corsair Memory, Inc.
@license   This source code is licensed under the MIT-style license found in the LICENSE file.
*/

var archetypes = {};
import("../../assets/archetypes.js").then(data => {
    // console.log('----loaded archetypes', data);
    archetypes = data.archetypes;
});

const infos_en = {
    "Filter": `Select/check resources from ALL bridges to be shown in the scroller.
    If no resource is selected, all resources of the selected bridge will be shown. The default resource is the one selected in the 'Lights' control.
    You can also type something into the 'Filter' field, to filter the resources by name.
    If you type in <i>@selected</i>, only currently selected resources are shown.
    If you type in <i>@name:</i> followed by a string, only resources which include this string are shown.
    If you type in <i>@type:</i> followed by e.g. 'plug', only resources of this type are shown.`,
    "Hint": `If you want to select this resource, click the checkbox.
    If you want to select all currently shown resources of this type, click the checkbox with the 'ALT-KEY' pressed.`
};
// // Leider habe ich bisher genau NULL Feedback bekommen, deshalb muss ich die Sachen alle selbst ausprobieren  und herausfinden... 

let infos = infos_en;
// let tpl = (f, h) => {
//     return `const Filter = \`${f}\`;
// const Hint = \`${h}\`;
// return { Filter, Hint };`;
// }

const getInfos = (lang) => {
    const loadData = (lang) => {
        return fetchData(`../tips/${lang}.js`, 'text').then(t => {
            return new Function(t)();
        });
    }
    
    switch(lang) {
        case 'de': return loadData('de');
        case 'en': return loadData('en');
        case 'fr': return loadData('fr');
        case 'es': return loadData('es');
        case 'ja': return loadData('ja');
        case 'ko': return loadData('ko');
        case 'zh-CN': return loadData('zh_CN');
        default: return infos_en;
    }
};

function PowerPI(inContext, inLanguage, inStreamDeckVersion, inPluginVersion, isEncoder, action) {
    // Inherit from PI
    PI.call(this, inContext, inLanguage, inStreamDeckVersion, inPluginVersion);
    getInfos(inLanguage).then(i => {
        infos = i;
    })
    
    this.init = () => {
        if(isEncoder && action === "com.elgato.philipshue.multi-state") {
            const f = new DeviceFilter(inContext, inLanguage, inStreamDeckVersion, inPluginVersion, isEncoder, action);
            this.filter = f;
            f.localization = this.localization;
            f.colors = this.colors;
            f.init();
        }
    };
}

// native toSorted will be available in a future version of Qt (hopefully)
if(!Array.prototype.toSorted) {
    Array.prototype.toSorted = function(compareFn) {
        return this.sort.call(this, compareFn);
    };
}

class DeviceFilter {
    types = [ 'light', 'room', 'zone' ];
    resourceList = [];
    colors = {
        highlightColor: '#555'
    };

    constructor (inContext, inLanguage, inStreamDeckVersion, inPluginVersion, isEncoder, action) {
        this.cache = cache;
        this.settings = settings;
        if(!this.settings.pi || Object.keys(this.settings.pi).length === 0) {
            this.settings.pi = {
                sortDirection: {
                    light: 'asc',
                    room: 'asc',
                    zone: 'asc'
                },
                details: []
            };
        }

        this.settings.lights = this.settings.lights || [];
        this.updateSettings = () => {
            settings = this.settings;
            saveSettings(action, inContext, settings);
        };
    }

    get nameFilter() {
        return this.settings.pi.nameFilter || '';
    }

    set nameFilter(value = '') {

        const selectors = {
            namefilter: '.namefilter',
        };

        this.settings.pi.nameFilter = value.trim();
        const closeboxes = this.$$('.kc_close');
        closeboxes.forEach(c => value === '' ? c.classList.add('invisible') : c.classList.remove('invisible'));
        const namefilters = this.$$(selectors.namefilter);
        namefilters.forEach(n => {
            if(value !== n.value) {
                n.value = value;
            }
        });
        this.showFilteredResources();
        this.updateSettings();
    }

    get sortDirection() {
        return this.settings.pi.sortDirection || {
            light: 'asc',
            room: 'asc',
            zone: 'asc'
        };
    }

    set sortDirection(value = {}) {
        this.settings.pi.sortDirection = value;
        this.updateSettings();
    }

    get details() {
        return this.settings.pi.details || [];
    }

    set details(value = []) {
        this.settings.pi.details = value;
        this.updateSettings();
    }

    getResourceInputs() {
        return Array.from(this.$$('.resource input'));
    }

    getResources() {
        return Array.from(this.$$('.resource'));
    }

    getSelectedResources() {
        // return this.getResourceInputs().filter(d => d.checked);
        const r = this.getResourceInputs();
        const l = this.settings.lights || [];
        return r.filter(d => l.includes(d.value));
    }

    // split(/[^A-Za-z]/);
    // split(/[!=-_]/)

    get filteredResources() {
        const r = this.getResources();
        if(this.nameFilter === '') {
            return r;
        } else if(this.nameFilter === '@selected') {
            const l = this.settings.lights || [];
            return r.filter(d => l.includes(d.getAttribute('rid')));
        } else if(this.nameFilter === '@unselected') {
            const l = this.settings.lights || [];
            return r.filter(d => !l.includes(d.getAttribute('rid')));
        } else if(this.nameFilter.startsWith('@type=')) {
            const type = this.nameFilter.slice(6).toLowerCase();
            return r.filter(d => d.style.display = d.getAttribute('rtype').includes(type));
        } else {
            const lowerCaseNameFilter = (this.nameFilter.startsWith('@name=') ? this.nameFilter.slice(6) : this.nameFilter).toLowerCase();
            return r.filter(d => d.title.toLowerCase().includes(lowerCaseNameFilter));
        }
    }

    updateFilterUIElements() {
        const $ = this.$;
        const operator = $('#operator');
        if(!operator) return;
        const s = $('#operator').value === '@selected' ? 'none' : 'inline-block';
        const t = $('.tiny .closeoverlay');
        t.style.display = s;
        console.log('updateFilterUIElements', this.filteredResources.length, $('#operator').value, t);
    }

    showFilteredResources() {
        const $$ = this.$$; //this.rootElement.querySelectorAll.bind(this.rootElement);
        const $ = this.$;
        const r = this.getResources();
        r.forEach(d => d.style.display = 'none');
        this.filteredResources.forEach(d => d.style.display = 'block');
        this.updateFilterUIElements();
    }

    hasInfo(forLabel) {
        return !!infos[ forLabel ];
    }

    getInfo(forLabel, useHeading) {
        const txt = infos[ forLabel ];
        if(!txt) return '';
        const heading = useHeading!== undefined ? `<h3>${typeof useHeading === 'string' ? useHeading : forLabel}</h3>` : '';
        return `${heading}${txt.split("\n").map(s => '<p>' + s.trim() + '</p>').join("")}`;
    }

    toggleSortDirection(type) {
        this.resourceList = [];
        this.settings[ type ] = [];
        this.sortDirection[ type ] = this.sortDirection[ type ] === 'asc' ? 'desc' : 'asc';
        this.createFilterUIElements();
        const sortedLights = this.getSelectedResources().filter(r => r.checked).map(r => r.value);
        this.settings.lights = [ ...sortedLights ];
    }

    init() {
        this.rootElement = document.getElementById('placeholder');
        this.$ = this.rootElement.querySelector.bind(this.rootElement);
        this.$$ = this.rootElement.querySelectorAll.bind(this.rootElement);

        // this.createFilterUIElements().then(() => this.activate());
        this.createFilterUIElements();
    }

    createResourcesArray() {
        this.resourceList = [];
        const sortMetaName = (a, b) => a.metadata?.name.localeCompare(b.metadata?.name);
        const asc = (a, b) => a.metadata?.name.localeCompare(b.metadata?.name);
        const desc = (a, b) => b.metadata?.name.localeCompare(a.metadata?.name);

        for(const type of this.types) { // lights, rooms, zones
            const typesArray = [];
            for(let c in this.cache) {
                const bridge = this.cache[ c ]; // bridge
                if(bridge[ type ]) {
                    typesArray.push(...Object.values(bridge[ type ]));
                }
            }
            // typesArray.sort(this.sortDirection[ type ] === 'asc' ? asc : desc);

            const arr = typesArray.toSorted(this.sortDirection[ type ] === 'asc' ? asc : desc);
            this.resourceList.push(...arr);
        }

        // for(const type of this.types) { // lights, rooms, zones
        //     const typesArray = [];
        //     for(let c in this.cache) {
        //         const bridge = this.cache[ c ]; // bridge
        //         if(bridge[ type ]) {
        //             typesArray.push(...Object.values(bridge[ type ]));
        //         }
        //     }
        //     typesArray.sort((a, b) => a.metadata?.name.localeCompare(b.metadata?.name));
        //     this.resourceList.push(...typesArray);
        // }
        return this.resourceList;
    }

    updateResourceTypeInputCheckbox() {
        this.types.forEach(t => {
            // find all resources of the selected type
            const typeArr = this.resourceList.filter(d => d.type === t);
            // if all lights are selected, show all lights as selected
            const r = this.$(`.resourceTypeInput[value="${t}"]`);
            if(r) {
                const includedTypes = typeArr.filter(d => this.settings.lights.includes(d.id));
                r.checked = includedTypes.length > 0 && includedTypes.length === typeArr.length;
                // if only some lights are selected, show the indeterminate checkbox
                if(includedTypes.length > 0 && includedTypes.length !== typeArr.length) {
                    r.classList.add('indeterminate');
                } else {
                    r.classList.remove('indeterminate');
                }
            }
        });
    }

    updateElement(e, inSetting, value) {
        let state;
        let setting = inSetting || this.settings.lights;
        if(e instanceof HTMLDetailsElement) {
            state = e.open;
        } else if(e instanceof HTMLInputElement) {
            state = e.checked;
            value = e.value;
        }
        
        if(state) {
            setting.includes(value) || setting.push(value);
        } else {
            if(setting.includes(value)) {
                setting.splice(setting.indexOf(value), 1);
            }
            // setting = setting.filter(l => l !== value); // doesn't work, because it replaces the reference
        }
        return setting;
    }

    createFilterUIElements() {
        if(!Array.isArray(this.resourceList) || this.resourceList.length === 0) this.createResourcesArray();
        const createDetails = this.createDetailsForType.bind(this);
        let containerEl = Utils.stringToHTML(this.createHeading() + this.types.map(createDetails).join('\n'), true);

        Utils.removeChildren(this.rootElement);
        this.rootElement.appendChild(containerEl);
        this.updateResourceTypeInputCheckbox();
        if(this.nameFilter.length) this.showFilteredResources();
        this.activate();
    }

    activate() {
        const selectors = {
            namefilter: '.namefilter',
        };
        console.log('activating UI elements');

        const $$ = this.$$; //this.rootElement.querySelectorAll.bind(this.rootElement);
        const $ = this.$; //this.rootElement.querySelector.bind(this.rootElement);

        $$('.resource input').forEach(e => e.addEventListener('click', (e) => {
            if(e.altKey) {
                this.filteredResources.forEach(r => {
                    const input = r.querySelector('input');
                    if(!input) return;
                    input.checked = e.target.checked;
                    this.updateElement(input);
                });
            } else {
                this.updateElement(e.target);
            }
            this.updateSettings();
            this.updateResourceTypeInputCheckbox();
        }));

        $$('.resourceTypeInput').forEach(r => r.addEventListener('click', (e) => {
            const list = r.checked ? this.resourceList.filter(a => a.type === r.value).map(a => a.id) : [];
            const resources = Array.from($$(`.resourceType[type="${r.value}"] .resource input`));
            resources.forEach(e => {
                e.checked = list.includes(e.value);
                this.updateElement(e);
            });
            this.updateSettings();
            this.updateResourceTypeInputCheckbox();
        }));

        $$('details').forEach(r => r.addEventListener('toggle', (e) => {
            const value = r.closest('.sdpi-item').getAttribute('type');
            this.updateElement(e.target, this.details, value);
            this.updateSettings();
        }));

        $$('.namefilter').forEach(r => r.addEventListener('input', Utils.debounce((e) => {
            this.nameFilter = e.target.value;
            this.updateSettings();
        }, 50)));

        $$('.kc_sort').forEach(r => r.addEventListener('click', (e) => {
            e.stopPropagation();
            e.preventDefault();
            const type = e.target.dataset.sort;
            if(!type) return;
            this.toggleSortDirection(type);
        }));

        let tooltip = document.querySelector('#dialog');
        tooltip.addEventListener('mouseleave', (f) => {
            this.closeDialog();
        });

        document.body.addEventListener('click', (e) => {
            this.closeDialog();
        });

        const showTooltip = (html) => {
            if(!html) return;
            tooltip.innerHTML = html;
            tooltip.showModal();
        };

        $$('.archetype').forEach(r => r.addEventListener('click', (e) => {
            e.stopPropagation();
            const rid = r.getAttribute('rid');
            if(!rid) return;
            showTooltip(this.tooltip(this.resourceList.find(d => d.id === rid)));
        }));

        $$('.sdpi-item-label').forEach(r => {
            const txt = r.textContent;
            if(!this.hasInfo(txt)) return;
            r.classList.add('showfeedback');
            r.addEventListener('click', (e) => {
                e.stopPropagation();
                showTooltip(this.getInfo(txt, txt));
            });
        });


        $$('.kc_close').forEach(r => r.addEventListener('click', (e) => {
            this.nameFilter = '';
        }));

        const operator = $('#operator');
        if(operator) {
            if(this.nameFilter.length === 0) {
                operator.selectedIndex = 0;
            } else {
                operator.value = this.nameFilter;
            }

            operator.addEventListener('change', (e) => {
                console.log('operator', e.target.value);
                e.stopPropagation();
                switch(e.target.value) {
                    case 'contains':
                        this.nameFilter = '@name:';
                        break;
                    case 'starts':
                        this.nameFilter = '@name:^';
                        break;
                    case 'is':
                        this.nameFilter = '@name:=';
                        break;
                    case 'is not':
                        this.nameFilter = '@name:!=';
                        break;
                    case '@selected':
                        this.nameFilter = '@selected';
                        break;
                }
                // showTooltip(this.getInfo('Filter', '<h3>How CHANGE works</h3>'));
            });

        }

        $('.kc_search').addEventListener('click', (e) => {});
        this.updateFilterUIElements();
    };

    closeDialog() {
        const el = document.querySelector('#dialog');
        el.close();
        // tooltip = null;
    }

    randomString = (len = 8) => [ ...Array(len) ].map(i => (~~(Math.random() * 36)).toString(36)).join('');
    // isSelected = (id) => this.settings.lights.includes(id);
    createHeading() {
        const explain = this.getInfo('Filter', true);
        const invisible = this.nameFilter.length === 0 ? "invisible" : '';
        const heading = `<div title="${explain}" class="sdpi-heading">${this.localization[ 'Filter' ] || 'Filter'}<span class="kc_icon kc_question">&nbsp;</span></div>`;
        const filt = `<div class="sdpi-item filter">
            <div class="sdpi-item-label">Filter</div>
            <div class="closeoverlay">
                <div class="kc_icon kc_search"></div>
                <input class="sdpi-item-value namefilter" type="text" value="${this.nameFilter || ''}" title="${explain}" placeholder="Search"/>
                <div class="kc_icon kc_close ${invisible}"></div>
            </div>
        </div>`;
        // +++andy - maybe create a more advanced filter using UI-elements?
        // const filt_ex = `<div class="sdpi-item filter">
        //     <div class="sdpi-item-label">Filter</div>
        //     <div class="sdpi-item-value tiny">
        //         <select class="select" id="what">
        //             <option value="name">Name</option>
        //             <option value="type">Type</option>
        //             <option value="@selected">Selected</option>
        //         </select>
        //         <select class="select" id="operator">
        //             <option value="contains">contains</option>
        //             <option value="starts">starts</option>
        //             <option value="is">is</option>
        //             <option value="is not">is not=</option>
        //         </select>
        //         <div class="closeoverlay">
        //             <input class="namefilter" type="text" value="${this.nameFilter || ''}" title="${explain}" placeholder="Search"/>
        //             <div class="kc_icon kc_close ${invisible}"></div>
        //         </div>
        //     </div>
        // </div>`;
        return heading + `${filt}`;
    }

    tooltip(resource) {
        if(!resource) return '';
        return `<div class='tooltip'>
        <h3>${resource.metadata?.name || ''} <div>Type: ${resource.type} / ${resource.metadata?.archetype}</div></h3>
        <p>ID: ${resource.id}</p>
        <p>Bridge: ${resource._bridge}  /  IP: ${cache[ resource._bridge ].ip}</p>
        <hr />
        ${this.getInfo('Hint', true)}
        </div>`;
    }

    createDetailsForType(type) {
        const typeArr = this.resourceList.filter(d => d.type === type);
        if(!typeArr.length) return;
        const rId = this.randomString();
        const label = Utils.capitalize(type + 's');
        const createResourceElement = this.createResourceElement.bind(this);
        const allLabel = this.localization[ 'All' ] || 'All';
        return `<div class="sdpi-item resourceType" type="${type}">
        <div class="sdpi-item-label">${this.localization[ label ] || label}</div>
        <details ${this.details.includes(type) ? 'open' : ''}>
            <summary><div class="summary-label">
                <input class="resourceTypeInput" id="${rId}" type="checkbox" value="${type}">
                <label for="${rId}"><span></span>${allLabel} <smaller>(${typeArr.length})</smaller></label>
                <span class="kc_icon kc_sort ${this.sortDirection[type]}" data-sort="${type}" title="Sort ${label} by name."></span>
            </div></summary>
            ${typeArr.map(createResourceElement).join('\n')}
        </details></div>`;
    }

    createResourceElement(resource) {
        const archetype = resource.metadata?.archetype || '';
        const svg = archetype.length ? `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 64 64"><path fill="#969696" d="${archetypes[ archetype ]?.path || ''}" /></svg>` : '';
        return `<div type="checkbox" class="sdpi-item resource" title="${resource.metadata?.name}" rid="${resource.id}" rtype="${resource.metadata.archetype} ${resource.type}">
<div class="sdpi-item-value flex">
  <div class="sdpi-item-child ">
    <input id="${resource.id}" type="checkbox" value="${resource.id}" ${this.settings.lights.includes(resource.id) ? 'checked' : ''}>
    <label for="${resource.id}" title="${this.tooltip(resource)}"><span></span>${resource.metadata?.name} <smaller>(${resource._bridge || ''})</smaller></label>
  </div>
  <div class="archetype" rid="${resource.id}">${svg}</div>
</div>
</div>`;
    }
}


// function changeSetting(ev, action, inContext) {
//     const id = ev.target.id;
//     console.log(ev, ev.altKey, ev.target.checked, ev.target.value);
//     const checked = ev.target.checked;
//     if(checked) {
//         if(!settings.lights) settings.lights = [];
//         if(!settings.lights.includes(id)) settings.lights.push(id);
//     } else {
//         const idx = settings.lights.indexOf(id);
//         if(idx !== -1) settings.lights.splice(idx, 1);
//         if(settings.lights.length === 0) {
//             delete settings.lights;
//         }
//     }

//     console.log('action', action, settings.lights);
//     console.log('changeSetting1', checked, id, ev);
//     settings.lights?.forEach((id) => {
//         console.log('changeSetting2', id, action);
//     });
//     // for(const id of Object.keys(settings.lights || {})) {
//     //     console.log('changeSetting2', id, settings.lights[ id ]);
//     // }
//     saveSettings(action, inContext, settings);
// }

// preSelectFilter() {
//     return '';
//     return `<hr/><div type="radio" class="sdpi-item" id="adjust_radio">
//         <div class="sdpi-item-label">Filter</div>
//         <div class="sdpi-item-value ">
//           <div class="sdpi-item-child">
//             <input id="rdio1" type="checkbox" name="rdio" ${this.types.includes('light') ? 'checked' : ''}>
//             <label for="rdio1" class="sdpi-item-label">
//               <span></span>Lights
//             </label>
//           </div>
//           <div class="sdpi-item-child">
//             <input id="rdio2" type="checkbox" value="off" name="rdio" ${this.types.includes('room') ? 'checked' : ''}>
//             <label for="rdio2" class="sdpi-item-label">
//               <span></span>Rooms
//             </label>
//           </div>
//           <div class="sdpi-item-child">
//             <input id="rdio3" type="checkbox" value="mute" name="rdio" ${this.types.includes('zone') ? 'checked' : ''}>
//             <label for="rdio3" class="sdpi-item-label">
//               <span></span>Zones
//             </label>
//           </div>
//         </div>
//       </div>`;

// }