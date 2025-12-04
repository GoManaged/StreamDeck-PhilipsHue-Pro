
import crypto from 'crypto';

/**
 * Calculates the SHA-256 fingerprint of a certificate.
 * @param {Object} cert - The certificate object (from socket.getPeerCertificate()).
 * @returns {string|null} The fingerprint in format "XX:XX:XX..." or null if invalid.
 */
export function getCertificateHash(cert) {
    if (!cert || !cert.raw) {
        return null;
    }
    
    const hash = crypto.createHash('sha256');
    hash.update(cert.raw);
    const digest = hash.digest('hex').toUpperCase();
    
    // Format with colons every 2 chars
    return digest.match(/.{1,2}/g).join(':');
}

/**
 * Verifies if a certificate matches the expected fingerprint.
 * @param {Object} cert - The certificate object.
 * @param {string} expectedFingerprint - The expected SHA-256 fingerprint.
 * @returns {boolean} True if matches.
 */
export function verifyCertificateFingerprint(cert, expectedFingerprint) {
    if (!cert || !expectedFingerprint) {
        return false;
    }
    
    const actualFingerprint = getCertificateHash(cert);
    if (!actualFingerprint) {
        return false;
    }
    
    return actualFingerprint === expectedFingerprint;
}
