import test from "node:test";
import assert from "node:assert/strict";
import { getClientIp, SlidingWindowRateLimiter } from "@/lib/rateLimit";

test("SlidingWindowRateLimiter enforces maxRequests and recovers after window", () => {
  const limiter = new SlidingWindowRateLimiter(3, 1000);
  const t0 = 10_000;

  assert.equal(limiter.check("1.2.3.4", t0).allowed, true);
  assert.equal(limiter.check("1.2.3.4", t0 + 100).allowed, true);
  assert.equal(limiter.check("1.2.3.4", t0 + 200).allowed, true);

  const blocked = limiter.check("1.2.3.4", t0 + 300);
  assert.equal(blocked.allowed, false);
  assert.equal(blocked.remaining, 0);
  assert.ok(blocked.retryAfterSeconds >= 1);

  assert.equal(limiter.check("5.6.7.8", t0 + 300).allowed, true);

  const recovered = limiter.check("1.2.3.4", t0 + 1100);
  assert.equal(recovered.allowed, true);
});

test("getClientIp extracts first x-forwarded-for address or falls back safely", () => {
  const h1 = new Headers({ "x-forwarded-for": "203.0.113.10, 10.0.0.1" });
  assert.equal(getClientIp(h1), "203.0.113.10");

  const h2 = new Headers({ "x-real-ip": "198.51.100.7" });
  assert.equal(getClientIp(h2), "198.51.100.7");

  assert.equal(getClientIp(new Headers()), "unknown");
});
