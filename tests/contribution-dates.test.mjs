import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { loadProfile } from "../scripts/lib/load-profile.mjs";

test("the twin reports the merge month of upstream contributions", () => {
  const lines = fs.readFileSync(new URL("../dist/llms-twin.txt", import.meta.url), "utf8").split("\n");
  const format = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
  let checked = 0;
  for (const c of loadProfile().openSourceContributions) {
    if (c.state !== "merged" || !c.mergedAt) continue;
    const row = lines.find(l => l.startsWith(`- ${c.repo} #${c.number},`));
    if (!row) continue; // Some contributions are archived or excluded by the display rules.
    const month = format.format(new Date(c.mergedAt));
    assert.ok(row.includes(`(merged, ${month})`), `${c.id} should show ${month}`);
    checked++;
  }
  assert.ok(checked > 0);
});
