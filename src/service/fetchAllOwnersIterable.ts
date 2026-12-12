import {
  type PublicClient,
  ContractFunctionExecutionError,
  ContractFunctionRevertedError,
} from "viem";

const ABI = [
  { type: "error", name: "OwnerQueryForNonexistentToken", inputs: [] },
  {
    type: "error",
    name: "ERC721NonexistentToken",
    inputs: [{ type: "uint256", name: "tokenId" }],
  },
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
  client: Pick<PublicClient, "getBlockNumber" | "readContract" | "multicall">;
}) {
  const blockNumber = await client.getBlockNumber();
  const count = Number(
    totalSupply ??
      (await client.readContract({
        abi: ABI,
        address: contractAddress,
        functionName: "totalSupply",
        blockNumber,
      })),
  );

  const owners = new Map<bigint, `0x${string}`>();
  // One bounded Multicall3 request at a time, all at the same block.
  const pageSize = 256;
  for (let start = 0; start < count; start += pageSize) {
    const contracts = Array.from(
      { length: Math.min(pageSize, count - start) },
      (_, i) =>
        ({
          abi: ABI,
          address: contractAddress,
          functionName: "ownerOf",
          args: [BigInt(start + i + (zeroIndex ? 0 : 1))],
        }) as const,
    );
    const results = await client.multicall({
      contracts,
      blockNumber,
      batchSize: 0,
    });
    for (const [i, result] of results.entries()) {
      if (result.status === "success") {
        owners.set(contracts[i].args[0], result.result);
        continue;
      }
      const error = result.error;
      const revert =
        error instanceof ContractFunctionExecutionError
          ? error.cause
          : undefined;
      if (
        revert instanceof ContractFunctionRevertedError &&
        (revert.reason === "NOT_MINTED" ||
          revert.reason === "ERC721: invalid token ID" ||
          revert.reason === "ERC721: owner query for nonexistent token" ||
          revert.data?.errorName === "OwnerQueryForNonexistentToken" ||
          revert.data?.errorName === "ERC721NonexistentToken")
      )
        continue;
      throw error;
    }
  }
  return owners;
}
