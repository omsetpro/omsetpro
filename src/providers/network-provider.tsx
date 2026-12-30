"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  defaultOmsetProNetwork,
  getOmsetProNetwork,
  omsetProNetworks,
  type OmsetProNetwork,
  type OmsetProNetworkKey,
} from "@/lib/web3/contract";

const STORAGE_KEY = "omsetpro-network";

type NetworkContextValue = {
  /** Currently selected OmsetPro network (Arc Mainnet by default). */
  network: OmsetProNetwork;
  networks: readonly OmsetProNetwork[];
  selectNetwork: (key: OmsetProNetworkKey) => void;
};

const NetworkContext = createContext<NetworkContextValue>({
  network: defaultOmsetProNetwork,
  networks: omsetProNetworks,
  selectNetwork: () => undefined,
});

function storedNetworkKey(): OmsetProNetworkKey {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    if (value === "qms" && getOmsetProNetwork("qms").isDeployed) {
      return "qms";
    }
  } catch {
    // Storage unavailable; fall through to the Arc default.
  }
  return "arc";
}

const subscribeToStorage = () => () => undefined;
const serverNetworkKey = (): OmsetProNetworkKey => "arc";

export function NetworkProvider({ children }: { children: ReactNode }) {
  // Server/first paint is Arc (original behaviour); a previously selected
  // (deployed) QMS choice is restored from localStorage after hydration.
  const storedKey = useSyncExternalStore(
    subscribeToStorage,
    storedNetworkKey,
    serverNetworkKey,
  );
  const [selectedKey, setSelectedKey] = useState<OmsetProNetworkKey>();
  const networkKey = selectedKey ?? storedKey;

  const value = useMemo<NetworkContextValue>(
    () => ({
      network: getOmsetProNetwork(networkKey),
      networks: omsetProNetworks,
      selectNetwork: (key) => {
        if (!getOmsetProNetwork(key).isDeployed) return;
        setSelectedKey(key);
        try {
          window.localStorage.setItem(STORAGE_KEY, key);
        } catch {
          // Selection still applies for this session.
        }
      },
    }),
    [networkKey],
  );

  return (
    <NetworkContext.Provider value={value}>{children}</NetworkContext.Provider>
  );
}

export function useOmsetProNetwork(): NetworkContextValue {
  return useContext(NetworkContext);
}
