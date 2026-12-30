import type { Address, Chain } from "viem";
import { publicEnv } from "@/config/env";
import { arcMainnet } from "@/config/arc-mainnet";
import { qmsTestnet } from "@/config/qms-testnet";
import { omsetProAbi } from "@/lib/web3/omsetpro-abi";

/**
 * Networks where OmsetPro agreements can run. Arc Mainnet is the default
 * and behaves exactly as before; QMS Testnet is an additional option that
 * only becomes usable once NEXT_PUBLIC_OMSETPRO_QMS_CONTRACT_ADDRESS is set.
 */
export type OmsetProNetworkKey = "arc" | "qms";

export type OmsetProNetwork = {
  key: OmsetProNetworkKey;
  chain: Chain;
  /** Undefined when the contract is not deployed on this network yet. */
  contractAddress: Address | undefined;
  /** Native currency symbol used for deposits on this network. */
  symbol: string;
  /** Native currency decimals (Arc USDC and QMS are both 18). */
  decimals: number;
  explorerUrl: string;
  contractExplorerUrl: string | undefined;
  isDeployed: boolean;
};

function defineNetwork(
  key: OmsetProNetworkKey,
  chain: Chain,
  contractAddress: Address | undefined,
): OmsetProNetwork {
  const explorerUrl = chain.blockExplorers?.default.url ?? "";
  return {
    key,
    chain,
    contractAddress,
    symbol: chain.nativeCurrency.symbol,
    decimals: chain.nativeCurrency.decimals,
    explorerUrl,
    contractExplorerUrl: contractAddress
      ? `${explorerUrl}/address/${contractAddress}`
      : undefined,
    isDeployed: Boolean(contractAddress),
  };
}

export const arcNetwork = defineNetwork(
  "arc",
  arcMainnet,
  publicEnv.NEXT_PUBLIC_OMSETPRO_CONTRACT_ADDRESS,
);

export const qmsNetwork = defineNetwork(
  "qms",
  qmsTestnet,
  publicEnv.NEXT_PUBLIC_OMSETPRO_QMS_CONTRACT_ADDRESS,
);

export const omsetProNetworks: readonly OmsetProNetwork[] = [
  arcNetwork,
  qmsNetwork,
];

export const defaultOmsetProNetwork = arcNetwork;

export function getOmsetProNetwork(
  key: OmsetProNetworkKey,
): OmsetProNetwork {
  return key === "qms" ? qmsNetwork : arcNetwork;
}

export function getOmsetProNetworkByChainId(
  chainId: number | undefined,
): OmsetProNetwork | undefined {
  return omsetProNetworks.find((network) => network.chain.id === chainId);
}

/**
 * Wagmi/viem contract config for a network. While the QMS deployment is
 * missing the runtime address is undefined, so callers must disable
 * reads/writes then (every agreement screen does via
 * `network.isDeployed`); the Address type keeps viem call sites typed.
 */
export function getOmsetProContract(network: OmsetProNetwork) {
  return {
    address: network.contractAddress as Address,
    abi: omsetProAbi,
  } as const;
}

/** Arc Mainnet contract config, unchanged from the original export. */
export const omsetProContract = {
  address: publicEnv.NEXT_PUBLIC_OMSETPRO_CONTRACT_ADDRESS,
  abi: omsetProAbi,
  explorerUrl: `${arcMainnet.blockExplorers.default.url}/address/${publicEnv.NEXT_PUBLIC_OMSETPRO_CONTRACT_ADDRESS}`,
} as const;

export function getAddressExplorerUrl(
  address: string,
  network: OmsetProNetwork = arcNetwork,
): string {
  return `${network.explorerUrl}/address/${address}`;
}

export function getTransactionExplorerUrl(
  hash: string,
  network: OmsetProNetwork = arcNetwork,
): string {
  return `${network.explorerUrl}/tx/${hash}`;
}
