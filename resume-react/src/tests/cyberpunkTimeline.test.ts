import { test } from "node:test";
import { strict as assert } from "node:assert";
import { hasTimelineDetails, getTimelineItemId } from "../shared/ui/timeline.helpers";

test("timeline item ids are stable and explicit ids take precedence", () => {
  assert.equal(getTimelineItemId({ id: "platform-refactor", title: "Platform Refactor" }, 0), "timeline-item-platform-refactor");
  assert.equal(getTimelineItemId({ title: "Platform Refactor", meta: "Now" }, 2), "timeline-item-platform-refactor-now");
});

test("timeline disclosures are available only for entries with detail content", () => {
  assert.equal(hasTimelineDetails({ title: "No detail" }), false);
  assert.equal(hasTimelineDetails({ title: "Summary", body: "A summary." }), true);
  assert.equal(hasTimelineDetails({ title: "List", details: ["One"] }), true);
});
