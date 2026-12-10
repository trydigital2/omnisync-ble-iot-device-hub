import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { colors, spacing, typography, borderRadius } from '../theme';
import {
  MeshUnicastNode,
  analyzeMeshTopology,
  getSampleMeshTopologyNodes,
} from '../utils/meshTopologyEngine';

export const MeshTopologyMapCard: React.FC = () => {
  const [nodes, setNodes] = useState<MeshUnicastNode[]>(getSampleMeshTopologyNodes());
  const summary = analyzeMeshTopology(nodes);

  const handleAllocateNode = () => {
    const newNode: MeshUnicastNode = {
      unicastAddressHex: summary.nextFreeUnicastHex,
      nodeName: `Mesh Relay #${nodes.length + 1}`,
      role: 'RELAY_PROXY',
      ttlHops: 2,
      roundTripLatencyMs: 19.2,
      neighborCount: 2,
    };
    setNodes((prev) => [...prev, newNode]);
    Alert.alert('Unicast Address Assigned', `Provisioned ${newNode.nodeName} at ${newNode.unicastAddressHex}.`);
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>🕸️ MESH UNICAST TOPOLOGY</Text>
        </View>
        <Text style={styles.nextAddr}>Next: {summary.nextFreeUnicastHex}</Text>
      </View>

      <Text style={styles.title}>BLE Mesh Address Allocation & Hops</Text>
      <Text style={styles.subtitle}>
        {summary.totalAllocatedNodes} nodes • Avg RTT {summary.averageRelayLatencyMs}ms • Max TTL {summary.maxHopDiameter}
      </Text>

      <View style={styles.nodeList}>
        {nodes.map((n) => (
          <View key={n.unicastAddressHex} style={styles.nodeRow}>
            <Text style={styles.addrPill}>{n.unicastAddressHex}</Text>
            <View style={styles.nodeInfo}>
              <Text style={styles.nodeName}>{n.nodeName}</Text>
              <Text style={styles.nodeRole}>{n.role} • {n.ttlHops} hops</Text>
            </View>
            <Text style={styles.nodeLat}>{n.roundTripLatencyMs}ms</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.addBtn} onPress={handleAllocateNode} activeOpacity={0.8}>
        <Text style={styles.addBtnText}>Allocate Unicast {summary.nextFreeUnicastHex}</Text>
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
  nextAddr: {
    fontSize: typography.fontSize.xs,
    color: colors.primaryLight,
    fontFamily: 'Courier',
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
  nodeList: {
    gap: 6,
    marginBottom: spacing.md,
  },
  nodeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceSecondary,
    padding: spacing.sm,
    borderRadius: borderRadius.md,
    gap: 8,
  },
  addrPill: {
    fontSize: 10,
    fontFamily: 'Courier',
    color: '#38BDF8',
    backgroundColor: '#0B0F19',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 4,
  },
  nodeInfo: {
    flex: 1,
  },
  nodeName: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
  },
  nodeRole: {
    fontSize: 10,
    color: colors.textSecondary,
  },
  nodeLat: {
    fontSize: 11,
    fontWeight: typography.fontWeight.bold,
    color: '#34D399',
  },
  addBtn: {
    backgroundColor: colors.primaryDark,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  addBtnText: {
    color: colors.white,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
});
