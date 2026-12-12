import { unstable_cache } from "next/cache";
import {
  client as ethereum,
  flsTokenAddress as society,
} from "@/viem/mainnet-client";
import {
  client as sepolia,
  flsTokenAddress as wrapped,
} from "@/viem/sepolia-client";
import {
  client as baseSepolia,
  flsTokenAddress as bulkMinter,
} from "@/viem/base-sepolia-client";
import { fetchAllOwnersIterable } from "./fetchAllOwnersIterable";

const collections = {
  ethereum: { client: ethereum, contractAddress: society, totalSupply: 8888n },
  sepolia: { client: sepolia, contractAddress: wrapped, totalSupply: 8888n },
  "base-sepolia": { client: baseSepolia, contractAddress: bulkMinter },
};
type Network = keyof typeof collections;

// Cache the complete public index per network. Session data stays outside the cache.
export const fetchOwners = unstable_cache(
  async (network: Network) => {
    const tokens = await fetchAllOwnersIterable({
      ...collections[network],
      zeroIndex: true,
    });
    const owners: Record<string, number[]> = {};
    for (const [id, owner] of tokens) {
      (owners[owner.toLowerCase()] ??= []).push(Number(id));
    }
    return owners;
  },
  ["collection-owners"],
  { revalidate: 300 },
);

export async function fetchOwnedTokenIds(
  network: Network,
  address: `0x${string}`,
) {
  const owners = await fetchOwners(network);
  return owners[address.toLowerCase()] ?? [];
}
