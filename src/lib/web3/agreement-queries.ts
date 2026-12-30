import type { Address } from "viem";

export type AgreementRole = "Owner" | "Borrower" | "Arbiter";

export const agreementQueryKeys = {
  all: ["omsetpro", "agreements"] as const,
  discovery: (address?: Address, chainId?: number) =>
    ["omsetpro", "agreements", "discovery", chainId, address] as const,
  detail: (agreementId: bigint, chainId?: number) =>
    [
      "omsetpro",
      "agreements",
      "detail",
      chainId,
      agreementId.toString(),
    ] as const,
};
