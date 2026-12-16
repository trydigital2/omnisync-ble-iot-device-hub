export interface BlePowerEstimate {
  advertisingIntervalMs: number;
  txPowerDbm: number;
  batteryCapacityMah: number;
  averageCurrentMicroAmps: number;
  estimatedBatteryLifeDays: number;
}

/**
 * Estimates CR2032 coin-cell battery longevity based on BLE advertising interval & TX power.
 */
export function estimateBleBeaconBatteryLife(
  advertisingIntervalMs: number,
  txPowerDbm: number = 0,
  batteryCapacityMah: number = 225
): BlePowerEstimate {
  // Base sleep current ~ 3.2 uA; active TX pulse scales inversely with advertising interval
  const txScale = txPowerDbm >= 4 ? 1.45 : txPowerDbm >= 0 ? 1.0 : 0.72;
  const activeCurrentUa = (18000 / Math.max(20, advertisingIntervalMs)) * txScale;
  const averageCurrentMicroAmps = Math.round((3.2 + activeCurrentUa) * 10) / 10;

  const totalMicroAmpHours = batteryCapacityMah * 1000 * 0.85; // 85% usable capacity
  const estimatedHours = totalMicroAmpHours / averageCurrentMicroAmps;
  const estimatedBatteryLifeDays = Math.round(estimatedHours / 24);

  return {
    advertisingIntervalMs,
    txPowerDbm,
    batteryCapacityMah,
    averageCurrentMicroAmps,
    estimatedBatteryLifeDays,
  };
}
