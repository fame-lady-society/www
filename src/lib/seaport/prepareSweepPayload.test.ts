import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import type { Listing } from "opensea-js";
import { zeroAddress, zeroHash } from "viem";
import { prepareSweepPayload } from "./prepareSweepPayload";

const originalFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = originalFetch;
});

function listing(orderType: number): Listing {
  const item = {
    token: zeroAddress,
    identifierOrCriteria: "0",
    startAmount: "1",
    endAmount: "1",
  };
  return {
    order_hash: zeroHash,
    protocol_address: zeroAddress,
    protocol_data: {
      parameters: {
        orderType,
        offerer: zeroAddress,
        zone: zeroAddress,
        zoneHash: zeroHash,
        conduitKey: zeroHash,
        salt: "1",
        startTime: "0",
        endTime: "100",
        offer: [
          { ...item, itemType: 2, identifierOrCriteria: String(orderType) },
        ],
        consideration: [{ ...item, itemType: 0, recipient: zeroAddress }],
      },
    },
  } as Listing;
}
function fulfillment(input_data: unknown) {
  return Response.json({
    fulfillment_data: {
      orders: [{ signature: "0x1234" }],
      transaction: { input_data },
    },
  });
}
test("keep zone data paired with its listing in a mixed sweep", async () => {
  globalThis.fetch = (async (url: string) => {
    const query = new URL(url, "http://localhost").searchParams;
    assert(!query.has("address"));
    return query.get("token_id") === "3"
      ? fulfillment({ advancedOrder: { extraData: "0xabcd" } })
      : fulfillment({ basicOrderParameters: {} });
  }) as typeof fetch;
  const { advancedOrders } = await prepareSweepPayload([
    listing(3),
    listing(0),
  ]);
  assert.deepEqual(
    advancedOrders.map((o) => o.extraData),
    ["0xabcd", "0x"],
  );
});
test("stop restricted orders without zone authorization before wallet submission", async () => {
  for (const input of [
    {},
    { advancedOrder: { extraData: "0x" } },
    { advancedOrder: { extraData: "invalid" } },
  ]) {
    globalThis.fetch = (async () => fulfillment(input)) as typeof fetch;
    for (const type of [2, 3])
      await assert.rejects(
        prepareSweepPayload([listing(type)]),
        /zone authorization/,
      );
  }
});
