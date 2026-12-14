export type MeshCipherSuite = 'ECDH_P256_AES_CCM_128' | 'OOB_STATIC_AUTH' | 'UNPROVISIONED';

export interface EcdhProvisioningSession {
  deviceUuid: string;
  curveName: 'secp256r1';
  provisionerPublicKeyHex: string;
  nodePublicKeyHex: string;
  oobConfirmationDigestHex: string;
  netKeyIndex: number;
  ivIndexHex: string;
  cipherSuite: MeshCipherSuite;
  isHandshakeVerified: boolean;
}

/**
 * Verifies ECDH P-256 public key format and computes deterministic provisioning confirmation digest.
 */
export function verifyEcdhMeshHandshake(
  provisionerPubHex: string,
  nodePubHex: string,
  oobAuthNonceHex: string
): { isKeyFormatValid: boolean; confirmationHashHex: string; sessionEntropyBits: number } {
  const cleanProv = provisionerPubHex.replace(/^0x/i, '');
  const cleanNode = nodePubHex.replace(/^0x/i, '');
  const isHex = /^[0-9a-fA-F]+$/;

  const isKeyFormatValid =
    cleanProv.length >= 64 &&
    cleanNode.length >= 64 &&
    isHex.test(cleanProv) &&
    isHex.test(cleanNode);

  // Deterministic lightweight confirmation digest simulation
  let hashAcc = 0x811c9dc5;
  const combined = `${cleanProv.slice(0, 16)}:${cleanNode.slice(0, 16)}:${oobAuthNonceHex}`;
  for (let i = 0; i < combined.length; i++) {
    hashAcc ^= combined.charCodeAt(i);
    hashAcc = Math.imul(hashAcc, 0x01000193) >>> 0;
  }

  return {
    isKeyFormatValid,
    confirmationHashHex: '0x' + hashAcc.toString(16).toUpperCase().padStart(8, '0'),
    sessionEntropyBits: isKeyFormatValid ? 128 : 0,
  };
}

export function getSampleEcdhSession(): EcdhProvisioningSession {
  return {
    deviceUuid: 'A1B2C3D4-E5F6-4789-90AB-CDEF12345678',
    curveName: 'secp256r1',
    provisionerPublicKeyHex: '049B8C7D6E5F4A3B2C1D0E9F8A7B6C5D4E3F2A1B0C9D8E7F6A5B4C3D2E1F0A9B8C',
    nodePublicKeyHex: '041A2B3C4D5E6F7A8B9C0D1E2F3A4B5C6D7E8F9A0B1C2D3E4F5A6B7C8D9E0F1A2B',
    oobConfirmationDigestHex: '0x7F3A91C2',
    netKeyIndex: 0,
    ivIndexHex: '0x00000005',
    cipherSuite: 'ECDH_P256_AES_CCM_128',
    isHandshakeVerified: false,
  };
}
