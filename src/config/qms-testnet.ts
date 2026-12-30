import { defineChain } from "viem";

/**
 * QMS Testnet (Testnet 2, QMS v1) — post-quantum Layer-1, EVM-compatible.
 * Network values per official QMS docs (docs.qms.finance), checked 30 Dec 2026.
 * Testnet only: native QMS here has no monetary value.
 */
export const qmsTestnet = defineChain({
  id: 19_480,
  name: "QMS Testnet",
  nativeCurrency: {
    name: "QMS",
    symbol: "QMS",
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ["https://rpc.testnet.qms.finance"],
      webSocket: ["wss://rpc.testnet.qms.finance"],
    },
  },
  blockExplorers: {
    default: {
      name: "QMSScan",
      url: "https://testnet.qmsscan.io",
    },
  },
  testnet: true,
});

/** Faucet: 10 test QMS per request, up to 4 requests per 24 hours. */
export const QMS_TESTNET_FAUCET_URL = "https://faucet.testnet.qms.finance";
