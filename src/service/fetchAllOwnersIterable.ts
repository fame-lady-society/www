import type { client as mainnetClient } from "@/viem/mainnet-client";
import type { client as polygonClient } from "@/viem/polygon-client";
import type { client as sepoliaClient } from "@/viem/sepolia-client";
import type { client as baseSepoliaClient } from "@/viem/base-sepolia-client";
import {
  ContractFunctionExecutionError,
  ContractFunctionRevertedError,
} from "viem";

const ABI = [
  {
    type: "function",
    inputs: [],
    name: "totalSupply",
    outputs: [{ name: "", internalType: "uint256", type: "uint256" }],
    stateMutability: "view",
  },
  {
    type: "function",
    inputs: [{ name: "id", internalType: "uint256", type: "uint256" }],
    name: "ownerOf",
    outputs: [{ name: "", internalType: "address", type: "address" }],
    stateMutability: "view",
  },
] as const;

export async function fetchAllOwnersIterable({
  contractAddress,
  client,
  totalSupply,
  zeroIndex,
}: {
  contractAddress: `0x${string}`;
  totalSupply?: bigint;
  zeroIndex?: boolean;
  client:
    | typeof mainnetClient
    | typeof polygonClient
    | typeof sepoliaClient
    | typeof baseSepoliaClient;
}) {
  totalSupply =
    totalSupply ??
    (await client.readContract({
      abi: ABI,
      address: contractAddress,
      functionName: "totalSupply",
    }));

  const ownerTokenMap = new Map<bigint, `0x${string}`>();
  await Promise.all(
    Array.from({ length: Number(totalSupply) }).map(async (_, index) => {
      const tokenId = BigInt(index + (zeroIndex ? 0 : 1));
      try {
        const owner = await client.readContract({
          abi: ABI,
          address: contractAddress,
          functionName: "ownerOf",
          args: [tokenId],
        });
        ownerTokenMap.set(tokenId, owner);
      } catch (error) {
        const revert =
          error instanceof ContractFunctionExecutionError
            ? error.cause
            : undefined;
        // Missing or burned tokens can revert. RPC failures must fail the scan
        // so a partial owner list never becomes a cacheable success.
        if (
          revert instanceof ContractFunctionRevertedError &&
          ((revert.raw && revert.raw !== "0x") ||
            revert.reason?.startsWith("execution reverted"))
        ) {
          return;
        }
        throw error;
      }
    }),
  );
  return ownerTokenMap;
}
