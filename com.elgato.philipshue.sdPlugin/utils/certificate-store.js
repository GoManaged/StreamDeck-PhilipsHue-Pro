
export const CERTIFICATE_FINGERPRINT_KEY = 'certificateFingerprint';

/**
 * updates the bridge configuration with the certificate fingerprint.
 * @param {Object} bridgeConfig - The bridge configuration object.
 * @param {string} fingerprint - The certificate fingerprint.
 * @returns {Object} The updated bridge configuration.
 */
export function storeCertificateFingerprint(bridgeConfig, fingerprint) {
    if (!bridgeConfig) {
        return bridgeConfig;
    }
    
    bridgeConfig[CERTIFICATE_FINGERPRINT_KEY] = fingerprint;
    return bridgeConfig;
}

/**
 * Retrieves the certificate fingerprint from the bridge configuration.
 * @param {Object} bridgeConfig - The bridge configuration object.
 * @returns {string|undefined} The fingerprint or undefined.
 */
export function getStoredCertificateFingerprint(bridgeConfig) {
    if (!bridgeConfig) {
        return undefined;
    }
    
    return bridgeConfig[CERTIFICATE_FINGERPRINT_KEY];
}
