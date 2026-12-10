export interface MeshUnicastNode {
  unicastAddressHex: string; // e.g. 0x0001 to 0x7FFF
  nodeName: string;
  role: 'PROVISIONER' | 'RELAY_PROXY' | 'LOW_POWER_NODE' | 'FRIEND_NODE';
  ttlHops: number;
  roundTripLatencyMs: number;
  neighborCount: number;
}

export interface MeshTopologySummary {
  totalAllocatedNodes: number;
  relayCoverageRatioPercent: number;
  maxHopDiameter: number;
  averageRelayLatencyMs: number;
  nextFreeUnicastHex: string;
}

/**
 * Computes Bluetooth SIG Mesh unicast allocation map and multi-hop relay latency.
 */
export function analyzeMeshTopology(nodes: MeshUnicastNode[]): MeshTopologySummary {
  const relayCount = nodes.filter((n) => n.role === 'RELAY_PROXY' || n.role === 'FRIEND_NODE').length;
  const relayCoverageRatioPercent =
    nodes.length > 0 ? Math.round((relayCount / nodes.length) * 100) : 0;

  const maxHopDiameter = nodes.length > 0 ? Math.max(...nodes.map((n) => n.ttlHops)) : 0;
  const avgLat =
    nodes.length > 0
      ? Math.round((nodes.reduce((s, n) => s + n.roundTripLatencyMs, 0) / nodes.length) * 10) / 10
      : 0;

  const nextAddr = nodes.length + 1;
  const nextFreeUnicastHex = '0x' + nextAddr.toString(16).toUpperCase().padStart(4, '0');

  return {
    totalAllocatedNodes: nodes.length,
    relayCoverageRatioPercent,
    maxHopDiameter,
    averageRelayLatencyMs: avgLat,
    nextFreeUnicastHex,
  };
}

export function getSampleMeshTopologyNodes(): MeshUnicastNode[] {
  return [
    { unicastAddressHex: '0x0001', nodeName: 'OmniSync Gateway Hub', role: 'PROVISIONER', ttlHops: 0, roundTripLatencyMs: 6.2, neighborCount: 4 },
    { unicastAddressHex: '0x0002', nodeName: 'Hallway Relay Node', role: 'RELAY_PROXY', ttlHops: 1, roundTripLatencyMs: 14.5, neighborCount: 3 },
    { unicastAddressHex: '0x0003', nodeName: 'Cold Room Temp LPN', role: 'LOW_POWER_NODE', ttlHops: 2, roundTripLatencyMs: 28.4, neighborCount: 1 },
  ];
}
