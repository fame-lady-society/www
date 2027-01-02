import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { LegacyWrapPage } from "./LegacyWrapPage";

describe("LegacyWrapPage", () => {
  it("presents the wrap history, key milestones, and links back to home and FAME", () => {
    const html = renderToStaticMarkup(<LegacyWrapPage />);

    assert.match(html, /404/);
    assert.match(html, /April 20, 2023/);
    assert.match(html, /July 12, 2024/);
    assert.match(html, /July 13/);
    assert.match(html, /snapshot/i);
    assert.match(html, /~25%/);
    assert.match(html, /January 1, 2027/);
    assert.match(html, /69 ETH/);
    assert.match(html, /href="\/"/);
    assert.match(html, /href="\/fame"/);
    assert.match(html, /href="\/lore"/);
    assert.match(html, /href="\/faq"/);
    assert.doesNotMatch(html, /href="\/wrap"|href="\/save-a-lady"/);
  });
});
