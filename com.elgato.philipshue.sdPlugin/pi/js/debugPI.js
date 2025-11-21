
function DebugPi(inContext, inLanguage, inStreamDeckVersion, inPluginVersion, isEncoder, action) {
    let instance = this;
    // Inherit from PI
    PI.call(this, inContext, inLanguage, inStreamDeckVersion, inPluginVersion);

    // Hide lights and bridges
    document.getElementById('xlights').style.display = 'none';
    document.getElementById('bridges').style.display = 'none';
        
    document.getElementById('placeholder').innerHTML = `
        <div class='sdpi-item'>
          <div class='sdpi-item-label' id='debug-label'>Topic</div>
          <select class='sdpi-item-value select' id='dbgtopic-select'>
            <option id='no-topic' value='no-topic'></option>
            <option id='dbgtopic-messages' value='messages'>Messages</option>
            <option id='dbgtopic-devices' value='devices'>Devices</option>
            <option id='dbgtopic-bridges' value='bridges'>Bridges</option>
            <option id='dbgtopic-discoveredBridges' value='discoveredBridges'>Discovered Bridges</option>
          </select>
        </div>
    `;
    
    // console.log('DebugPI', { inContext, inLanguage, inStreamDeckVersion, inPluginVersion, isEncoder, action });
    function topicChanged(inEvent) {
        console.log('DEBUG: topicChanged', inEvent.target.value);
        if(inEvent.target.value === 'no-scenes') {
            // do nothing
        } else {
            // Save the new scene settings
            settings.topic = inEvent.target.value;
            instance.saveSettings();
        }
    }
    const el = document.getElementById('dbgtopic-select');
    if(el) {
        el.value = settings.topic;
        el.addEventListener('change', topicChanged);
    }

    this.init = () => {

    };
 
}
