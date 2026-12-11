import test from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { WaitlistForm } from "@/components/WaitlistForm";
import { ExperienceStages } from "@/components/Stages/ExperienceStages";
import { HowItWorks } from "@/components/HowItWorks";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import PrivacyPage from "@/app/privacy/page";
import TermsPage from "@/app/terms/page";

test("WaitlistForm hero & final variants render unchecked consent, honeypot, and accessible inputs", () => {
  const heroHtml = renderToStaticMarkup(
    React.createElement(WaitlistForm, { variant: "hero", inputId: "t-hero" })
  );
  assert.ok(heroHtml.includes('type="email"'));
  assert.ok(heroHtml.includes('type="checkbox"'));
  assert.equal(heroHtml.includes('type="checkbox" checked'), false);
  assert.ok(heroHtml.includes('href="/privacy"'));
  assert.ok(heroHtml.includes('href="/terms"'));
  assert.ok(heroHtml.includes('name="website"'));
  assert.ok(heroHtml.includes('tabindex="-1"'));

  const finalHtml = renderToStaticMarkup(
    React.createElement(WaitlistForm, { variant: "final", inputId: "t-final" })
  );
  assert.ok(finalHtml.includes('type="radio"'));
  assert.ok(finalHtml.includes('value="both"'));
  assert.ok(finalHtml.includes('value="buyer"'));
  assert.ok(finalHtml.includes('value="seller"'));
  assert.equal(finalHtml.includes('type="checkbox" checked'), false);
});

test("ExperienceStages renders single H1, all 8 categories, and clear pre-launch sample framing", () => {
  const html = renderToStaticMarkup(React.createElement(ExperienceStages));
  const h1Matches = html.match(/<h1\b/g) ?? [];
  assert.equal(h1Matches.length, 1);

  for (const name of [
    "Fashion &amp; Clothing",
    "Footwear",
    "Electronics",
    "Home &amp; Living",
    "Books &amp; Education",
    "Kids &amp; Baby",
    "Accessories",
    "Sports &amp; Fitness",
  ]) {
    assert.ok(html.includes(name), `Expected category "${name}" in rendered HTML`);
  }

  assert.equal(html.includes("preview real local listings"), false);
  assert.ok(html.includes("Sample preview"));
  assert.ok(html.includes("aria-pressed="));
});

test("HowItWorks, FaqAccordion, FinalCta, and Footer render valid semantic landmarks and headings", () => {
  const howHtml = renderToStaticMarkup(React.createElement(HowItWorks));
  assert.ok(howHtml.includes('role="tablist"'));
  assert.ok(howHtml.includes('role="tabpanel"'));
  assert.ok(howHtml.includes("Sell (9 steps)"));
  assert.ok(howHtml.includes("Buy (8 steps)"));

  const faqHtml = renderToStaticMarkup(React.createElement(FaqAccordion));
  assert.ok(faqHtml.includes('aria-expanded="true"'));
  assert.ok(faqHtml.includes('role="region"'));

  const ctaHtml = renderToStaticMarkup(React.createElement(FinalCta));
  assert.ok(ctaHtml.includes("Be among the first neighbours in"));
  assert.equal(ctaHtml.includes("first 100 neighbours"), false);

  const footerHtml = renderToStaticMarkup(React.createElement(Footer));
  const h2Idx = footerHtml.indexOf("<h2");
  const h3Idx = footerHtml.indexOf("<h3");
  assert.ok(h2Idx !== -1 && h3Idx !== -1 && h2Idx < h3Idx);
  assert.ok(footerHtml.includes('href="/privacy"'));
  assert.ok(footerHtml.includes('href="/terms"'));
});

test("PrivacyPage and TermsPage disclose processors, retention, deletion, and pre-launch status", () => {
  const privacyHtml = renderToStaticMarkup(React.createElement(PrivacyPage));
  assert.ok(privacyHtml.includes("Vercel"));
  assert.ok(privacyHtml.includes("Google Sheets"));
  assert.ok(privacyHtml.includes("Data retention"));
  assert.ok(privacyHtml.includes("hello@nearo.in"));

  const termsHtml = renderToStaticMarkup(React.createElement(TermsPage));
  assert.ok(termsHtml.includes("pre-launch waitlist phase"));
  assert.ok(termsHtml.includes("Prohibited items"));
  assert.ok(termsHtml.includes("hello@nearo.in"));
});
