export interface VibrationSpectralBin {
  frequencyHz: number;
  amplitudeMmPerSec: number;
}

export interface VibrationAnomalyReport {
  sensorNodeId: string;
  rmsVelocityMmPerSec: number;
  dominantPeakHz: number;
  iso10816Zone: 'ZONE_A_GOOD' | 'ZONE_B_ACCEPTABLE' | 'ZONE_C_UNSATISFACTORY' | 'ZONE_D_DAMAGE';
  bearingFaultSuspected: boolean;
}

/**
 * Evaluates edge FFT vibration bins against ISO 10816-3 industrial machinery thresholds.
 */
export function analyzeEdgeVibrationSpectrum(
  sensorNodeId: string,
  bins: VibrationSpectralBin[]
): VibrationAnomalyReport {
  const sumSquares = bins.reduce((acc, b) => acc + Math.pow(b.amplitudeMmPerSec, 2), 0);
  const rmsVelocityMmPerSec = Math.round(Math.sqrt(sumSquares / Math.max(1, bins.length)) * 100) / 100;

  const peakBin = [...bins].sort((a, b) => b.amplitudeMmPerSec - a.amplitudeMmPerSec)[0] || {
    frequencyHz: 0,
    amplitudeMmPerSec: 0,
  };

  let iso10816Zone: VibrationAnomalyReport['iso10816Zone'] = 'ZONE_A_GOOD';
  if (rmsVelocityMmPerSec >= 7.1) {
    iso10816Zone = 'ZONE_D_DAMAGE';
  } else if (rmsVelocityMmPerSec >= 4.5) {
    iso10816Zone = 'ZONE_C_UNSATISFACTORY';
  } else if (rmsVelocityMmPerSec >= 2.3) {
    iso10816Zone = 'ZONE_B_ACCEPTABLE';
  }

  return {
    sensorNodeId,
    rmsVelocityMmPerSec,
    dominantPeakHz: peakBin.frequencyHz,
    iso10816Zone,
    bearingFaultSuspected: peakBin.frequencyHz >= 180 && peakBin.amplitudeMmPerSec >= 4.0,
  };
}

export function getSampleVibrationBins(): VibrationSpectralBin[] {
  return [
    { frequencyHz: 50, amplitudeMmPerSec: 1.4 },
    { frequencyHz: 100, amplitudeMmPerSec: 2.1 },
    { frequencyHz: 210, amplitudeMmPerSec: 5.2 },
    { frequencyHz: 320, amplitudeMmPerSec: 1.8 },
  ];
}
