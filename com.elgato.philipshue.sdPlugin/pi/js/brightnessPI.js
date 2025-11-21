/**
@file      brightnessPI.js
@brief     Philips Hue Plugin
@copyright (c) 2019, Corsair Memory, Inc.
@license   This source code is licensed under the MIT-style license found in the LICENSE file.
*/

function BrightnessPI(inContext, inLanguage, inStreamDeckVersion, inPluginVersion, isEncoder) {
    // Init BrightnessPI
    let instance = this;

    // Inherit from PI
    PI.call(this, inContext, inLanguage, inStreamDeckVersion, inPluginVersion);

    // Add brightness slider
    document.getElementById('placeholder').innerHTML = `
        <div type="range" class="sdpi-item" draggable="true">
            <div class="sdpi-item-label" id="brightness-label">${instance.localization[ 'Brightness' ]}</div>
            <div class="sdpi-item-value">
               <span class="clickable" value=1>1%</span>
                <input id="brightness-input" class="floating-tooltip colorbrightness" data-suffix="%" type="range" min="1" max="100" value="${settings.brightness}">
               <span class="clickable" value=100>100%</span>
            </div>
        </div>
      ${this.getEncoderOptions(settings.scaleTicks, isEncoder)}
      `;

    // Before overwriting parent method, save a copy of it
    let piLocalize = this.localize;

    // Localize the UI
    this.localize = () => {
        // Call PIs localize method
        piLocalize.call(instance);

        setTimeout(() => {
            // Localize the brightness label
            document.getElementById('brightness-label').innerHTML = instance.localization[ 'Brightness' ];
            if(isEncoder) {
                document.getElementById('scaleticks-label').innerHTML = instance.localization[ 'Scale Ticks' ] || 'Scale Ticks';
            }
        }, 1);
    };

    // const values = [ 1, 2, 3, 4, 5, 10 ];
    // const selectedIndex = values.indexOf(Number(settings.scaleTicks));
    /*
          <div type="range" class="sdpi-item">
        <div class="sdpi-item-label" id="brightness-label"></div>
        <div class="sdpi-item-value">
            <input class="floating-tooltip" data-suffix="%" type="range" id="brightness-input" min="1" max="100" value="${settings.brightness}">
        </div>
      </div>
      */

    

    // Initialize the tooltips
    initToolTips();
    this.activateMiniSliderCheckBox();

    // Add event listener
    // document.getElementById('brightness-input').addEventListener('change', brightnessChanged);
    const inp = document.getElementById('brightness-input');
    inp.addEventListener('change', brightnessChanged);
    activateClickableSpan(inp, brightnessChanged);

    if(isEncoder) {
        document.getElementById('scaleticks-input').addEventListener('change', scaleticksChanged);
    }

    // Brightness changed
    function brightnessChanged(inEvent) {
        // Save the new brightness settings
        settings.brightness = inEvent.target.value;
        instance.saveSettings();

        // Inform the plugin that a new brightness is set
        instance.sendToPlugin({
            piEvent: 'valueChanged',
        });
    }

    function scaleticksChanged(inEvent) {
        settings.scaleTicks = inEvent.target.value;
        instance.saveSettings();
    }

}
