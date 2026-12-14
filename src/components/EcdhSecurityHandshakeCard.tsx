import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { colors, spacing, typography, borderRadius } from '../theme';
import {
  getSampleEcdhSession,
  verifyEcdhMeshHandshake,
} from '../utils/bleCryptoSecurityEngine';

export const EcdhSecurityHandshakeCard: React.FC = () => {
  const [session, setSession] = useState(getSampleEcdhSession());
  const verification = verifyEcdhMeshHandshake(
    session.provisionerPublicKeyHex,
    session.nodePublicKeyHex,
    'OOB-4821'
  );

  const handleConfirmProvisioning = () => {
    setSession((prev) => ({
      ...prev,
      isHandshakeVerified: true,
      oobConfirmationDigestHex: verification.confirmationHashHex,
    }));
    Alert.alert(
      'ECDH P-256 Handshake Verified 🔐',
      `AES-CCM ${verification.sessionEntropyBits}-bit NetKey distributed. Digest: ${verification.confirmationHashHex}.`
    );
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>🔐 ECDH P-256 PROVISIONING</Text>
        </View>
        <Text style={styles.curveText}>{session.curveName}</Text>
      </View>

      <Text style={styles.title}>Mesh Cryptographic Key Exchange</Text>
      <Text style={styles.subtitle}>UUID: {session.deviceUuid.slice(0, 18)}...</Text>

      <View style={styles.keyBox}>
        <Text style={styles.keyLabel}>Cipher Suite: {session.cipherSuite}</Text>
        <Text style={styles.keyHex}>
          Node PubKey: {session.nodePublicKeyHex.slice(0, 24)}...
        </Text>
        <Text style={styles.keyHex}>
          Confirm Hash: {session.oobConfirmationDigestHex} ({verification.sessionEntropyBits}-bit)
        </Text>
      </View>

      <TouchableOpacity
        style={[styles.verifyBtn, session.isHandshakeVerified && styles.verifyBtnDone]}
        disabled={session.isHandshakeVerified}
        onPress={handleConfirmProvisioning}
        activeOpacity={0.8}
      >
        <Text style={styles.verifyBtnText}>
          {session.isHandshakeVerified ? '✓ AES-CCM NetKey Bound' : 'Verify ECDH Key & Bind NetKey'}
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
  curveText: {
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
  keyBox: {
    backgroundColor: '#0B0F19',
    padding: spacing.sm,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
    gap: 4,
  },
  keyLabel: {
    fontSize: 11,
    color: '#38BDF8',
    fontWeight: typography.fontWeight.bold,
  },
  keyHex: {
    fontSize: 10,
    color: colors.textSecondary,
    fontFamily: 'Courier',
  },
  verifyBtn: {
    backgroundColor: colors.primaryDark,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  verifyBtnDone: {
    backgroundColor: '#064E3B',
  },
  verifyBtnText: {
    color: colors.white,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
});
