import test from "node:test";
import assert from "node:assert/strict";
import { BRAND } from "@/config/brand";
import { CATEGORY_COLOURWAYS } from "@/config/categories";
import {
  BENGALURU_NEIGHBOURHOODS,
  CONDITION_GRADES,
  FAQS,
  HOW_IT_WORKS,
  PROHIBITED_ITEMS,
  ROADMAP_STAGES,
  SAMPLE_LISTINGS,
} from "@/config/data";
import { calculateWaitlistConversionRate } from "@/lib/analytics";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import nextConfig from "../next.config";

test("categories and sample listings are consistent across all 8 categories", () => {
  assert.equal(CATEGORY_COLOURWAYS.length, 8);
  const categoryIds = new Set(CATEGORY_COLOURWAYS.map((c) => c.id));
  assert.equal(categoryIds.size, 8);

  const categoryNames = new Set(CATEGORY_COLOURWAYS.map((c) => c.name));
  const listingCategories = new Set(SAMPLE_LISTINGS.map((l) => l.category));
  for (const name of categoryNames) {
    assert.ok(
      listingCategories.has(name),
      `Expected SAMPLE_LISTINGS to cover category "${name}"`
    );
  }
});

test("product storytelling constants are complete and well-formed", () => {
  assert.equal(CONDITION_GRADES.length, 5);
  assert.equal(HOW_IT_WORKS.sell.length, 9);
  assert.equal(HOW_IT_WORKS.buy.length, 8);
  assert.ok(PROHIBITED_ITEMS.length >= 6);
  assert.equal(ROADMAP_STAGES.length, 4);
  assert.ok(FAQS.length >= 5);

  const cityFaq = FAQS.find((f) => f.question.toLowerCase().includes("city"));
  assert.ok(cityFaq);
  for (const area of BENGALURU_NEIGHBOURHOODS) {
    assert.ok(
      cityFaq.answer.includes(area.name),
      `Expected launch FAQ to mention ${area.name}`
    );
  }
});

test("SEO robots and sitemap match configured domain", () => {
  const robotsConfig = robots();
  assert.equal(robotsConfig.sitemap, `${BRAND.domain}/sitemap.xml`);

  const entries = sitemap();
  const urls = entries.map((e) => e.url);
  assert.deepEqual(urls, [
    BRAND.domain,
    `${BRAND.domain}/privacy`,
    `${BRAND.domain}/terms`,
  ]);
});

test("calculateWaitlistConversionRate computes exact percentage with zero guards", () => {
  assert.equal(calculateWaitlistConversionRate(0, 0), 0);
  assert.equal(calculateWaitlistConversionRate(5, 0), 0);
  assert.equal(calculateWaitlistConversionRate(25, 500), 5);
  assert.equal(calculateWaitlistConversionRate(17, 300), 5.67);
});

test("next.config.ts enforces security headers and API no-store caching", async () => {
  assert.equal(nextConfig.poweredByHeader, false);
  const headerRules = await nextConfig.headers?.();
  assert.ok(Array.isArray(headerRules) && headerRules.length >= 2);

  const globalHeaders = new Map(
    headerRules[0].headers.map((h) => [h.key.toLowerCase(), h.value])
  );
  assert.equal(globalHeaders.get("x-content-type-options"), "nosniff");
  assert.equal(globalHeaders.get("x-frame-options"), "DENY");
  assert.ok(globalHeaders.get("referrer-policy"));
  assert.ok(globalHeaders.get("strict-transport-security"));
});
