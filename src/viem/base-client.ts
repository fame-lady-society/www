import { claimToFameFromNetwork } from "@/features/claim-to-fame/contracts";
import {
  createPublicClient,
  http,
  fallback,
  createWalletClient,
  HttpTransportConfig,
} from "viem";
import { privateKeyToAccount } from "viem/accounts";
import { base } from "viem/chains";
import { baseRpcUrls, baseServerRpcUrl } from "./baseRpcUrls";

const baseRpcTransportConfig = {
  batch: true,
  retryCount: 10,
  fetchOptions: {
    next: {
      revalidate: 60,
    },
  },
} satisfies HttpTransportConfig;

const liveBaseRpcTransportConfig = {
  batch: true,
  retryCount: 10,
  fetchOptions: {
    cache: "no-store",
  },
} satisfies HttpTransportConfig;

const serverRpcUrl =
  typeof window === "undefined" ? baseServerRpcUrl() : undefined;
const urls = serverRpcUrl ? [serverRpcUrl] : baseRpcUrls();

function createBaseRpcTransports(config: HttpTransportConfig) {
  return fallback(urls.map((url) => http(url, config)));
}

export const client = createPublicClient({
  transport: createBaseRpcTransports(baseRpcTransportConfig),
  chain: base,
  batch: {
    multicall: true,
  },
});

export const liveClient = createPublicClient({
  transport: createBaseRpcTransports(liveBaseRpcTransportConfig),
  chain: base,
  batch: {
    multicall: true,
  },
});

export const walletClient = createWalletClient({
  transport: createBaseRpcTransports(baseRpcTransportConfig),
  chain: base,
});

export const createSignerAccount = () =>
  privateKeyToAccount(process.env.BASE_SIGNER_PRIVATE_KEY! as `0x${string}`);

export const claimToFameAddress = claimToFameFromNetwork(base.id);
