"use client";

import { useSwitchChain } from "wagmi";
import { useOmsetProNetwork } from "@/providers/network-provider";
import type { OmsetProNetworkKey } from "@/lib/web3/contract";

/**
 * Chooses which network OmsetPro agreements run on. Selecting a network
 * also asks the connected wallet to switch to it; agreement screens still
 * verify the wallet chain before any read/write, exactly as on Arc.
 */
export function NetworkSelector() {
  const { network, networks, selectNetwork } = useOmsetProNetwork();
  const switchChain = useSwitchChain();

  return (
    <label className="network-selector">
      <span className="network-selector-label">Network</span>
      <select
        aria-label="OmsetPro network"
        value={network.key}
        onChange={(event) => {
          const key = event.target.value as OmsetProNetworkKey;
          const selected = networks.find((item) => item.key === key);
          if (!selected || !selected.isDeployed) return;
          selectNetwork(key);
          void switchChain
            .switchChainAsync({ chainId: selected.chain.id })
            .catch(() => undefined);
        }}
      >
        {networks.map((item) => (
          <option key={item.key} value={item.key} disabled={!item.isDeployed}>
            {item.chain.name}
            {item.isDeployed ? "" : " (not deployed yet)"}
          </option>
        ))}
      </select>
    </label>
  );
}
