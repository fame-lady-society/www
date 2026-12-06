import assert from "node:assert/strict";
import { test } from "node:test";
import { createPublicClient, custom, encodeAbiParameters } from "viem";
import { mainnet } from "viem/chains";
import { fetchAllOwnersIterable } from "./fetchAllOwnersIterable";

const address = "0x0000000000000000000000000000000000000001";

function scanOwner(request: () => Promise<string>) {
  const client = createPublicClient({
    chain: mainnet,
    transport: custom({ request }, { retryCount: 0 }),
  });
  return fetchAllOwnersIterable({
    client,
    contractAddress: address,
    totalSupply: 1n,
  });
}

test("owner scan records a successful ownerOf", async () => {
  const owners = await scanOwner(async () =>
    encodeAbiParameters([{ type: "address" }], [address]),
  );
  assert.deepEqual(owners, new Map([[1n, address]]));
});

test("owner scan skips a missing token that reverts", async () => {
  const owners = await scanOwner(async () => {
    throw Object.assign(new Error("execution reverted"), {
      code: 3,
      data: "0x",
    });
  });
  assert.equal(owners.size, 0);
});

test("owner scan rejects when the provider fails", async () => {
  await assert.rejects(
    scanOwner(async () => {
      throw Object.assign(new Error("upstream busy"), { code: -32603 });
    }),
    /upstream busy/,
  );
});
