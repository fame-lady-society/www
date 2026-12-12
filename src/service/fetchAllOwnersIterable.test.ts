import assert from "node:assert/strict";
import { test } from "node:test";
import {
  createPublicClient,
  custom,
  decodeFunctionData,
  encodeAbiParameters,
  encodeErrorResult,
  encodeFunctionResult,
  multicall3Abi,
  type Hex,
} from "viem";
import { mainnet } from "viem/chains";
import { fetchAllOwnersIterable } from "./fetchAllOwnersIterable";

const address = "0x0000000000000000000000000000000000000001";
const owner = {
  success: true,
  returnData: encodeAbiParameters([{ type: "address" }], [address]),
};
function revert(reason: string) {
  return {
    success: false,
    returnData: encodeErrorResult({
      abi: [{ type: "error", name: "Error", inputs: [{ type: "string" }] }],
      errorName: "Error",
      args: [reason],
    }),
  };
}
function scan(
  reply: (size: number) => { success: boolean; returnData: Hex }[],
  totalSupply = 1n,
  zeroIndex = false,
) {
  const client = createPublicClient({
    chain: mainnet,
    transport: custom(
      {
        request: async ({ method, params }) => {
          if (method === "eth_blockNumber") return "0x1234567";
          assert.equal(method, "eth_call");
          assert.equal(params[1], "0x1234567");
          const call = decodeFunctionData({
            abi: multicall3Abi,
            data: params[0].data,
          });
          assert.equal(call.functionName, "aggregate3");
          return encodeFunctionResult({
            abi: multicall3Abi,
            functionName: "aggregate3",
            result: reply(call.args[0].length),
          });
        },
      },
      { retryCount: 0 },
    ),
  });
  return fetchAllOwnersIterable({
    client,
    contractAddress: address,
    totalSupply,
    zeroIndex,
  });
}

test("full wrap scan uses bounded multicalls at one block", async () => {
  const sizes: number[] = [];
  const owners = await scan(
    (size) => {
      sizes.push(size);
      return Array(size).fill(owner);
    },
    8888n,
    true,
  );
  assert.equal(sizes.length, 35);
  assert.equal(Math.max(...sizes), 256);
  assert.equal(owners.size, 8888);
  assert.equal(owners.get(0n), address);
  assert.equal(owners.get(8887n), address);
});
test("Solmate missing tokens leave subsequent IDs intact", async () => {
  assert.deepEqual(
    await scan(() => [revert("NOT_MINTED"), owner], 2n),
    new Map([[2n, address]]),
  );
});
test("unknown reverts and incomplete multicalls reject the scan", async () => {
  await assert.rejects(
    scan(() => [revert("contract paused")]),
    /contract paused/,
  );
  await assert.rejects(
    scan(() => [{ success: false, returnData: "0xdeadbeef" }]),
  );
  await assert.rejects(
    scan(() => [owner], 2n),
    /results mismatch/,
  );
});
test("a provider error after a successful page rejects the whole scan", async () => {
  await assert.rejects(
    scan((size) => {
      if (size === 1)
        throw Object.assign(new Error("upstream busy"), { code: -32603 });
      return Array(size).fill(owner);
    }, 257n),
    /upstream busy/,
  );
});
