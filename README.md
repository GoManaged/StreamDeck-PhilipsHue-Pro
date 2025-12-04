# Philips Hue Plugin for Stream Deck - Hue Bridge Pro Support

This is a modified version of the official Elgato Philips Hue Stream Deck plugin with **added support for the Philips Hue Bridge Pro**.

## The Problem

The Philips Hue Bridge Pro requires HTTPS connections but uses a **self-signed SSL certificate** that doesn't comply with modern web standards (missing SAN field). The original plugin runs setup and pairing in a browser environment, which cannot bypass SSL certificate validation - making the Bridge Pro unusable with Stream Deck.

## The Solution

This patched version **moves SSL-sensitive operations from the browser to the Node.js backend** and implements **Certificate Pinning (Trust On First Use)**. This allows the plugin to:

- ✅ Automatically discover Bridge Pro on the network
- ✅ Manually add Bridge Pro by IP address
- ✅ Pair with Bridge Pro using the physical button and **securely capture its certificate**
- ✅ Maintain full backward compatibility with older Hue Bridges (v1, v2)

## Installation

### Option 1: Manual Installation (Recommended)

1. **Download this repository** and extract the zip file
2. **Locate your Stream Deck plugins folder**:
   - Windows: `%appdata%\Elgato\StreamDeck\Plugins\`
   - macOS: `~/Library/Application Support/com.elgato.StreamDeck/Plugins/`
3. **Backup the existing plugin** (if installed):
   - Rename `com.elgato.philipshue.sdPlugin` to `com.elgato.philipshue.sdPlugin.backup`
4. **Copy this plugin folder** to the plugins directory as `com.elgato.philipshue.sdPlugin`
5. **Restart Stream Deck** completely (quit and relaunch)

### Option 2: Replace Existing Installation

1. **Uninstall** the official Philips Hue plugin from Stream Deck (if installed)
2. **Close Stream Deck** completely
3. **Copy this plugin folder** to the plugins directory
4. **Restart Stream Deck**

## Usage

### Adding Bridge Pro

**Option A: Manual Entry (Most Reliable)**
1. Add a Philips Hue action to your Stream Deck
2. Click the **Bridge dropdown** → "Add Bridge..." → "Enter Manually"
3. Enter your Bridge Pro IP address (e.g., `192.168.1.50`)
4. Click "Validate input"
5. When prompted, **press the physical button on your Bridge Pro**
6. Wait for pairing to complete
7. Your Bridge Pro is now connected!

**Option B: Auto-Discovery**
1. Add a Philips Hue action
2. Click the Bridge dropdown
3. Bridge Pro should appear in the list (if on same network)
4. Select it and follow pairing instructions

### Adding Legacy Bridges

Legacy Hue Bridges (v1, v2) work exactly as before:
- Auto-discovery via mDNS
- Manual entry via IP address
- Full backward compatibility

## Technical Changes

### Modified Files

- **`index.js`** (Backend)
  - Updated `getBridgeConfig()` to try HTTPS first with SSL bypass (public config only), then HTTP
  - Added `checkBridgeIP` handler for backend bridge validation
  - Added `pairBridge` handler for backend-based pairing with **Certificate Pinning**
  - Uses native `https.request()` module with `rejectUnauthorized: true` (secure) for data connections
  - Implemented `checkServerIdentity` to strictly verify certificate fingerprints

- **`setup/js/pairingView.js`** (Setup UI)
  - Replaced browser-based pairing with backend messaging
  - Listens for pairing results from Node.js backend

- **`setup/js/manualView.js`** (Manual Entry)
  - Uses backend for bridge validation (bypasses browser SSL restrictions)
  - Added visible status box for debugging

- **`setup/js/main.js`** & **`pi/js/main.js`** (Message Routing)
  - Forward bridge check and pairing messages between windows and backend

- **`pi/js/pi.js`** (Property Inspector)
  - Event handlers for `checkBridgeIP` and `pairBridge` events
  - Forwards requests to plugin backend

### How It Works

```
Setup Window (Browser) 
    ↓ CustomEvent
Property Inspector
    ↓ sendToPlugin
Backend (Node.js) with Secure Pairing (TOFU)
    ↓ HTTPS Request
Bridge Pro ✅
    ↓ Response + Certificate Fingerprint
Backend (Stores Fingerprint) → PI → Setup Window
```

## Troubleshooting

### Bridge Not Found

- Ensure the bridge is on the same network as your computer
- Try manual entry with the bridge's IP address

### Logs

Stream Deck logs can be found at:
- Windows: `%appdata%\Elgato\StreamDeck\logs\`
- Look for `com.elgato.philipshue0.log`

## Security Note

This plugin uses **Certificate Pinning** (Trust On First Use). When you first pair with a Bridge Pro, the plugin captures and stores the unique fingerprint of the Bridge's self-signed certificate. All subsequent connections enforce SSL verification (`rejectUnauthorized: true`) and strictly check that the server presents the same certificate. This prevents Man-in-the-Middle (MitM) attacks while allowing connection to local devices with self-signed certificates.

## Credits

- **Original Plugin**: Elgato/Corsair
- **Bridge Pro Support**: Community patch

## License

This modification maintains the same license as the original plugin.

## Disclaimer

This is an unofficial modification of the Elgato Philips Hue plugin. Use at your own risk. Not affiliated with or endorsed by Elgato or Signify/Philips Hue.

## Support

If you encounter issues:
1. Check the Stream Deck logs for detailed error messages
2. Ensure your Bridge Pro firmware is up to date
3. Try manual bridge entry if auto-discovery fails
4. Report issues on the GitHub repository

---

**Version**: v2.1.0 (Secure Bridge Pro Support)  
**Based on**: Elgato Philips Hue Plugin v2.0.0.48

