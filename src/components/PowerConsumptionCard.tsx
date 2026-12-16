import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { colors, spacing, typography, borderRadius } from '../theme';
import { estimateBleBeaconBatteryLife } from '../utils/blePowerProfilerEngine';

export const PowerConsumptionCard: React.FC = () => {
  const [advIntervalMs, setAdvIntervalMs] = useState(500);
  const estimate = estimateBleBeaconBatteryLife(advIntervalMs, 0, 225);

  const handleCycleInterval = () => {
    const next = advIntervalMs === 500 ? 1000 : advIntervalMs === 1000 ? 200 : 500;
    setAdvIntervalMs(next);
    Alert.alert('Advertising Interval Tuned', `Updated beacon interval to ${next} ms.`);
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>🔋 BLE POWER PROFILER</Text>
        </View>
        <Text style={styles.intervalText}>{advIntervalMs} ms adv</Text>
      </View>

      <Text style={styles.title}>CR2032 Coin-Cell Battery Modeler</Text>
      <Text style={styles.subtitle}>Tradeoff between beacon advertising interval & longevity</Text>

      <View style={styles.metricsRow}>
        <View style={styles.metricCol}>
          <Text style={styles.metricLabel}>Avg Current</Text>
          <Text style={styles.metricVal}>{estimate.averageCurrentMicroAmps} uA</Text>
        </View>
        <View style={styles.metricCol}>
          <Text style={styles.metricLabel}>Est. Longevity</Text>
          <Text style={[styles.metricVal, { color: '#34D399' }]}>
            {estimate.estimatedBatteryLifeDays} Days
          </Text>
        </View>
      </View>

      <TouchableOpacity style={styles.tuneBtn} onPress={handleCycleInterval} activeOpacity={0.8}>
        <Text style={styles.tuneBtnText}>Cycle Advertising Interval (200 / 500 / 1000ms)</Text>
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
    backgroundColor: '#064E3B',
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: borderRadius.full,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: typography.fontWeight.bold,
    color: '#34D399',
  },
  intervalText: {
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
  tuneBtn: {
    backgroundColor: colors.primaryDark,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  tuneBtnText: {
    color: colors.white,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
});
