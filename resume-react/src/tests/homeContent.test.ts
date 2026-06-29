import { test } from "node:test";
import { strict as assert } from "node:assert";
import { siteProfile } from "../content/site";
import { DEFAULT_HOME_CONTACT_LEAD, resolveHomeContent } from "../features/home/homeContent";

test("home content resolver falls back to profile copy and applies trimmed overrides", () => {
  assert.deepEqual(resolveHomeContent(siteProfile, { tagline: "", introduction: "", contactLead: "" }), {
    tagline: siteProfile.tagline,
    introduction: siteProfile.introduction,
    contactLead: DEFAULT_HOME_CONTACT_LEAD,
  });

  assert.deepEqual(resolveHomeContent(siteProfile, {
    tagline: "  Custom tagline  ",
    introduction: "Custom intro",
    contactLead: "  Custom contact  ",
  }), {
    tagline: "Custom tagline",
    introduction: "Custom intro",
    contactLead: "Custom contact",
  });
});
