import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { colors, spacing, typography, borderRadius } from '../theme';
import {
  analyzeEdgeVibrationSpectrum,
  getSampleVibrationBins,
} from '../utils/edgeVibrationFftEngine';

export const VibrationAnomalyCard: React.FC = () => {
  const bins = getSampleVibrationBins();
  const report = analyzeEdgeVibrationSpectrum('BLE-VIB-MTR-09', bins);

  const handleExportFft = () => {
    Alert.alert(
      'Edge FFT Diagnostics',
      `Node ${report.sensorNodeId}: RMS ${report.rmsVelocityMmPerSec} mm/s • Peak @ ${report.dominantPeakHz} Hz (${report.iso10816Zone}).`
    );
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>📈 EDGE FFT VIBRATION TELEMETRY</Text>
        </View>
        <Text style={styles.peakText}>{report.dominantPeakHz} Hz peak</Text>
      </View>

      <Text style={styles.title}>ISO 10816-3 Bearing Fault Monitor</Text>
      <Text style={styles.subtitle}>
        Sensor {report.sensorNodeId} • {report.iso10816Zone.replace(/_/g, ' ')}
      </Text>

      <View style={styles.metricsRow}>
        <View style={styles.metricCol}>
          <Text style={styles.metricLabel}>RMS Velocity</Text>
          <Text style={[styles.metricVal, { color: '#FBBF24' }]}>{report.rmsVelocityMmPerSec} mm/s</Text>
        </View>
        <View style={styles.metricCol}>
          <Text style={styles.metricLabel}>Bearing Health</Text>
          <Text style={[styles.metricVal, { color: report.bearingFaultSuspected ? '#F87171' : '#34D399' }]}>
            {report.bearingFaultSuspected ? 'FAULT HARMONIC' : 'NOMINAL'}
          </Text>
        </View>
      </View>

      <TouchableOpacity style={styles.exportBtn} onPress={handleExportFft} activeOpacity={0.8}>
        <Text style={styles.exportBtnText}>Inspect 4-Bin FFT Harmonic Snapshot</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.base,
    marginVertical: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  badge: {
    backgroundColor: '#422006',
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: borderRadius.full,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: typography.fontWeight.bold,
    color: '#FBBF24',
  },
  peakText: {
    fontSize: typography.fontSize.xs,
    color: colors.primaryLight,
    fontWeight: typography.fontWeight.bold,
  },
  title: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    marginTop: spacing.xs,
  },
  subtitle: {
    fontSize: typography.fontSize.xs,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: colors.surfaceSecondary,
    padding: spacing.sm,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
  },
  metricCol: {
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: 9,
    color: colors.textMuted,
    textTransform: 'uppercase',
  },
  metricVal: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    marginTop: 2,
  },
  exportBtn: {
    backgroundColor: colors.primaryDark,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  exportBtnText: {
    color: colors.white,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
});
