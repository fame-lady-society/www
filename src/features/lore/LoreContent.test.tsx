import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { LoreContent } from "./LoreContent";

describe("LoreContent", () => {
  it("renders the wrap archive statistics, milestones, highlights, and contract links", () => {
    const html = renderToStaticMarkup(<LoreContent />);

    assert.match(html, /The Wrap Archive/);
    assert.match(html, /~25%/);
    assert.match(html, /Token #614/);
    assert.match(html, /500 wrapped/);
    assert.match(html, /1,000th wrap/);
    assert.match(html, /202 wrapped/);
    assert.match(html, /1,500th wrap/);
    assert.match(html, /1,759 wrapped/);
    assert.match(html, /Jul 12–13, 2024/);
    assert.match(html, /69 ETH/);
    assert.match(html, /etherscan\.io\/address\/0x6cf4328f1ea83b5d592474f9fcdc714faafd1574/i);
    assert.doesNotMatch(html, /href="\/wrap"|href="\/save-a-lady"/);
  });
});
