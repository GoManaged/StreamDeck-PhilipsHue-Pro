/**
@file      brightnessRelPI.js
@brief     Philips Hue Plugin
@copyright (c) 2019, Corsair Memory, Inc.
@license   This source code is licensed under the MIT-style license found in the LICENSE file.
*/

function BrightnessRelPI(inContext, inLanguage, inStreamDeckVersion, inPluginVersion, isEncoder) {
    // Init BrightnessPI
    let instance = this;

    // Inherit from PI
    PI.call(this, inContext, inLanguage, inStreamDeckVersion, inPluginVersion);

    // Before overwriting parent method, save a copy of it
    let piLocalize = this.localize;

    // Localize the UI
    this.localize = function() {
        // Call PIs localize method
        piLocalize.call(instance);

        // Localize the brightness label
        document.getElementById('brightness-rel-label').innerHTML = instance.localization[ 'Steps' ];
    };

    // Add steps slider
    // document.getElementById('placeholder').innerHTML = `
    //   <div type="range" class="sdpi-item">
    //     <div class="sdpi-item-label" id="brightness-rel-label"></div>
    //     <div class="sdpi-item-value">
    //       <input class="floating-tooltip brightness-rel-input" data-suffix="%" type="range" id="brightness-rel-input" min="-50" max="50" value="${settings.brightnessRel}">
    //     </div>
    //   </div>`

    document.getElementById('placeholder').innerHTML = `
      <div class="sdpi-item" id="select_single">
            <div class="sdpi-item-label" id="brightness-rel-label">Steps</div>
            <select class="sdpi-item-value select brightness-rel-input">
                    ${createStepsOptions(settings.steps)}
            </select>
        </div>
    `;

    // Initialize the tooltips
    initToolTips();
    this.activateMiniSliderCheckBox();

    // Add event listener
    // document.getElementById('brightness-rel-input').addEventListener('change', brightnessRelChanged);
    document.querySelectorAll('.brightness-rel-input').forEach(e => e.addEventListener('change', brightnessRelChanged));

    // Brightness changed
    function brightnessRelChanged(inEvent) {
        // Save the new brightness settings
        settings.brightnessRel = inEvent.target.value;
        settings.steps = inEvent.target.value;
        instance.saveSettings();

        // Inform the plugin that a new brightness is set
        instance.sendToPlugin({ 'piEvent': 'valueChanged' });
    }
}
