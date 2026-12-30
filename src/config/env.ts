import { getAddress, isAddress, type Address } from "viem";
import { z } from "zod";

const httpUrlSchema = z
  .string()
  .trim()
  .url()
  .refine(
    (value) => value.startsWith("https://") || value.startsWith("http://"),
    {
      message: "must be an HTTP or HTTPS URL",
    },
  );

const addressSchema = z
  .string()
  .trim()
  .refine(isAddress, { message: "must be a valid EVM address" })
  .transform((value) => getAddress(value) as Address);

const publicEnvSchema = z.object({
  NEXT_PUBLIC_PRIVY_APP_ID: z.string().trim().min(1),

  NEXT_PUBLIC_ARC_RPC_URL: httpUrlSchema,

  NEXT_PUBLIC_OMSETPRO_CONTRACT_ADDRESS: addressSchema,

  // Optional: OmsetPro deployment on QMS Testnet. Unset/empty means the
  // QMS network option is shown as not yet deployed instead of crashing.
  NEXT_PUBLIC_OMSETPRO_QMS_CONTRACT_ADDRESS: z
    .union([z.literal(""), addressSchema])
    .optional()
    .transform((value) => (value ? value : undefined)),
});

const parsedPublicEnv = publicEnvSchema.safeParse({
  NEXT_PUBLIC_PRIVY_APP_ID:
    process.env.NEXT_PUBLIC_PRIVY_APP_ID,

  NEXT_PUBLIC_ARC_RPC_URL:
    process.env.NEXT_PUBLIC_ARC_RPC_URL,

  NEXT_PUBLIC_OMSETPRO_CONTRACT_ADDRESS:
    process.env.NEXT_PUBLIC_OMSETPRO_CONTRACT_ADDRESS,

  NEXT_PUBLIC_OMSETPRO_QMS_CONTRACT_ADDRESS:
    process.env.NEXT_PUBLIC_OMSETPRO_QMS_CONTRACT_ADDRESS ||
    // OmsetPro deployed on QMS Testnet (chain 19480), 2026-12-31.
    "0xed335ed7c7e02545155d1491a2cf5814ceb93fc1",
});

if (!parsedPublicEnv.success) {
  const invalidVariables = parsedPublicEnv.error.issues
    .map((issue) => issue.path.join("."))
    .join(", ");

  throw new Error(
    `Invalid public environment configuration. Check: ${invalidVariables}`,
  );
}

export const publicEnv = parsedPublicEnv.data;
