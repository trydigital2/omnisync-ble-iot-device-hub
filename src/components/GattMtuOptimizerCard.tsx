import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { colors, spacing, typography, borderRadius } from '../theme';
import { calculateMtuFragmentation } from '../utils/mtuFragmentationEngine';

export const GattMtuOptimizerCard: React.FC = () => {
  const [mtu, setMtu] = useState<number>(247);
  const plan = calculateMtuFragmentation(65536, mtu, 15, 4);

  const handleToggleMtu = () => {
    const nextMtu = mtu === 247 ? 517 : 247;
    setMtu(nextMtu);
    Alert.alert('ATT MTU Negotiated', `Updated GATT ATT_MTU to ${nextMtu} bytes.`);
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>⚡ GATT MTU FRAGMENTATION</Text>
        </View>
        <Text style={styles.mtuText}>{plan.negotiatedMtuBytes} B MTU</Text>
      </View>

      <Text style={styles.title}>Dynamic Buffer Fragmentation Engine</Text>
      <Text style={styles.subtitle}>
        64 KB payload split into {plan.fragmentCount} ATT notification packets
      </Text>

      <View style={styles.metricsBox}>
        <View style={styles.metricCol}>
          <Text style={styles.metricLabel}>Payload/Pkt</Text>
          <Text style={styles.metricVal}>{plan.effectivePayloadPerPacket} B</Text>
        </View>
        <View style={styles.metricCol}>
          <Text style={styles.metricLabel}>Throughput</Text>
          <Text style={[styles.metricVal, { color: colors.primaryLight }]}>{plan.estimatedThroughputKbps} kbps</Text>
        </View>
        <View style={styles.metricCol}>
          <Text style={styles.metricLabel}>Est. Time</Text>
          <Text style={styles.metricVal}>{plan.transferDurationMs} ms</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.toggleBtn} onPress={handleToggleMtu} activeOpacity={0.8}>
        <Text style={styles.toggleBtnText}>
          {mtu === 247 ? 'Upgrade to Max 517B ATT MTU' : 'Reset to Standard 247B MTU'}
        </Text>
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
    backgroundColor: '#083344',
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: borderRadius.full,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: typography.fontWeight.bold,
    color: '#38BDF8',
  },
  mtuText: {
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
  metricsBox: {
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
  toggleBtn: {
    backgroundColor: colors.primaryDark,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  toggleBtnText: {
    color: colors.white,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
});
