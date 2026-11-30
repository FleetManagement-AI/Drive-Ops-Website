import { afterEach, describe, expect, it, vi } from "vitest";
import {
  APPROVED_FALLBACK_PLANS,
  createPricingStore,
  PRICING_CACHE_MS,
  validatePlansResponse,
} from "@/lib/pricing/plans";
const envelope = () => ({ data: structuredClone(APPROVED_FALLBACK_PLANS) });
afterEach(() => {
  vi.useRealTimers();
});
describe("validated shared pricing", () => {
  it("accepts the public API shape and never invents missing limits or prices", () => {
    expect(validatePlansResponse(envelope())).toEqual(APPROVED_FALLBACK_PLANS);
    for (const mutate of [
      (x: ReturnType<typeof envelope>) => {
        delete (x.data[0] as Partial<(typeof x.data)[0]>).price;
      },
      (x: ReturnType<typeof envelope>) => {
        delete (x.data[0].limits as Partial<(typeof x.data)[0]["limits"]>)
          .maxVehicles;
      },
      (x: ReturnType<typeof envelope>) => {
        x.data[1].id = x.data[0].id;
      },
    ]) {
      const input = envelope();
      mutate(input);
      expect(() => validatePlansResponse(input)).toThrow();
    }
  });
  it.each(["NaN", "Infinity", "-1", "", "free"])(
    "rejects invalid price %s",
    (price) => {
      const input = envelope();
      input.data[0].price = price;
      expect(() => validatePlansResponse(input)).toThrow();
    },
  );
  it("rejects empty arrays, unsupported cycles, fractional limits and invalid trial terms", () => {
    expect(() => validatePlansResponse({ data: [] })).toThrow();
    for (const patch of [
      { billingCycle: "weekly" },
      { trialPeriodDays: -1 },
      { limits: { maxVehicles: 1.5, maxDrivers: 2, maxUsers: 2 } },
    ]) {
      const input = envelope();
      Object.assign(input.data[0], patch);
      expect(() => validatePlansResponse(input)).toThrow();
    }
  });
  it("supports explicit null limits and removes inactive plans", () => {
    const input = envelope();
    input.data[0].limits.maxVehicles = null;
    input.data[1].isActive = false;
    const plans = validatePlansResponse(input);
    expect(plans).toHaveLength(3);
    expect(plans[0].limits.maxVehicles).toBeNull();
  });
  it("deduplicates concurrent consumers and keeps successful pricing fresh for five minutes", async () => {
    vi.useFakeTimers();
    let time = 100;
    const fetcher = vi.fn().mockResolvedValue(envelope());
    const store = createPricingStore(fetcher, () => time);
    const a = store.load();
    const b = store.load();
    expect(a).toBe(b);
    await a;
    time += PRICING_CACHE_MS - 1;
    await store.load();
    expect(fetcher).toHaveBeenCalledTimes(1);
    store.dispose();
  });
  it("expires without polling and replaces old data atomically after refresh", async () => {
    vi.useFakeTimers();
    let time = 100;
    const input = envelope();
    const fetcher = vi.fn().mockResolvedValueOnce(input);
    let resolveRefresh: (value: unknown) => void = () => {};
    fetcher.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolveRefresh = resolve;
        }),
    );
    const store = createPricingStore(fetcher, () => time);
    await store.load();
    time += PRICING_CACHE_MS;
    vi.advanceTimersByTime(PRICING_CACHE_MS);
    expect(store.getSnapshot().status).toBe("expired");
    expect(store.getSnapshot().plans).toEqual([]);
    expect(fetcher).toHaveBeenCalledTimes(1);
    const refresh = store.refreshOnVisible();
    await Promise.resolve();
    expect(store.getSnapshot().status).toBe("loading");
    const next = envelope();
    next.data[1].price = "1099.00";
    resolveRefresh(next);
    await refresh;
    expect(store.getSnapshot().plans[1].price).toBe("1099.00");
    expect(store.getSnapshot().expiresAt).toBe(time + PRICING_CACHE_MS);
    store.dispose();
  });
  it("uses only approved fallback on API failure and retries on the next mount", async () => {
    const fetcher = vi
      .fn()
      .mockRejectedValueOnce(new Error("offline"))
      .mockResolvedValueOnce(envelope());
    const store = createPricingStore(fetcher);
    await store.load();
    expect(store.getSnapshot()).toEqual({
      status: "fallback",
      plans: APPROVED_FALLBACK_PLANS,
      expiresAt: 0,
    });
    await store.refreshOnVisible();
    expect(fetcher).toHaveBeenCalledTimes(1);
    await store.load();
    expect(store.getSnapshot().status).toBe("ready");
    expect(fetcher).toHaveBeenCalledTimes(2);
    store.dispose();
  });
  it("falls back on malformed refresh and replaces fallback on explicit retry", async () => {
    const fetcher = vi
      .fn()
      .mockResolvedValueOnce({ data: [{ name: "unknown" }] })
      .mockResolvedValueOnce(envelope());
    const store = createPricingStore(fetcher);
    await store.load();
    expect(store.getSnapshot().status).toBe("fallback");
    await store.load(true);
    expect(store.getSnapshot().status).toBe("ready");
    store.dispose();
  });
  it("ignores superseded asynchronous responses", async () => {
    let resolveOld: (value: unknown) => void = () => {};
    const fetcher = vi
      .fn()
      .mockImplementationOnce(
        () =>
          new Promise((resolve) => {
            resolveOld = resolve;
          }),
      )
      .mockResolvedValueOnce(envelope());
    const store = createPricingStore(fetcher);
    const old = store.load();
    await Promise.resolve();
    store.dispose();
    await store.load();
    const next = envelope();
    next.data[1].price = "1.00";
    resolveOld(next);
    await old;
    expect(store.getSnapshot().plans[1].price).toBe("999.00");
    store.dispose();
  });
});
