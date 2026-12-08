export interface MtuFragmentationPlan {
  negotiatedMtuBytes: number;
  attHeaderOverheadBytes: number;
  effectivePayloadPerPacket: number;
  totalPayloadBytes: number;
  fragmentCount: number;
  estimatedThroughputKbps: number;
  transferDurationMs: number;
}

/**
 * Computes optimal GATT ATT MTU fragmentation and estimated throughput over BLE 5.0 2M PHY.
 */
export function calculateMtuFragmentation(
  totalPayloadBytes: number,
  negotiatedMtuBytes: number = 247,
  connectionIntervalMs: number = 15,
  packetsPerInterval: number = 4
): MtuFragmentationPlan {
  const safeMtu = Math.max(23, Math.min(517, negotiatedMtuBytes));
  const attHeaderOverheadBytes = 3;
  const effectivePayloadPerPacket = safeMtu - attHeaderOverheadBytes;
  const fragmentCount = Math.ceil(Math.max(1, totalPayloadBytes) / effectivePayloadPerPacket);

  const bytesPerSecond =
    (effectivePayloadPerPacket * packetsPerInterval * 1000) / Math.max(7.5, connectionIntervalMs);
  const estimatedThroughputKbps = Math.round(((bytesPerSecond * 8) / 1000) * 10) / 10;
  const transferDurationMs = Math.round((totalPayloadBytes / Math.max(1, bytesPerSecond)) * 1000);

  return {
    negotiatedMtuBytes: safeMtu,
    attHeaderOverheadBytes,
    effectivePayloadPerPacket,
    totalPayloadBytes,
    fragmentCount,
    estimatedThroughputKbps,
    transferDurationMs,
  };
}
