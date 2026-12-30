import { formatEther, formatUnits } from "viem";
import type { OmsetProNetwork } from "@/lib/web3/contract";

export function formatAddress(address: string): string {
  return `${address.slice(0, 6)}…${address.slice(-4)}`;
}

export function formatUsdcBalance(value: bigint): string {
  const amount = Number(formatEther(value));

  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: amount < 1 ? 5 : 3,
  }).format(amount);
}

/**
 * Chain-aware native amount, e.g. "1.5 USDC" on Arc and "1.5 QMS" on QMS
 * Testnet. Uses the network's own decimals instead of assuming 18.
 */
export function formatNativeAmount(
  value: bigint,
  network: OmsetProNetwork,
): string {
  return `${formatUnits(value, network.decimals)} ${network.symbol}`;
}
