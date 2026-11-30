export type BillingCycle = "monthly" | "yearly";
export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  billingCycle: BillingCycle;
  trialPeriodDays?: number;
  isActive?: boolean;
  isSelfServe?: boolean;
  requiresCustomQuote?: boolean;
  limits: {
    maxVehicles: number | null;
    maxDrivers: number | null;
    maxUsers: number | null;
  };
}
export const PRICING_CACHE_MS = 5 * 60 * 1000;
export const APPROVED_FALLBACK_PLANS: PricingPlan[] = [
  {
    id: "f1a65a31-f78b-40ea-af10-63b649f33b50",
    name: "Free",
    price: "0.00",
    billingCycle: "monthly",
    trialPeriodDays: 30,
    limits: { maxVehicles: 2, maxDrivers: 2, maxUsers: 2 },
  },
  {
    id: "08d247fb-2a6e-43f8-b86a-a4af3a2f1a26",
    name: "Basic",
    price: "999.00",
    billingCycle: "monthly",
    trialPeriodDays: 30,
    limits: { maxVehicles: 10, maxDrivers: 10, maxUsers: 2 },
  },
  {
    id: "652873c4-aed5-47d8-b352-f395649b73e1",
    name: "Professional",
    price: "2499.00",
    billingCycle: "monthly",
    trialPeriodDays: 30,
    limits: { maxVehicles: 30, maxDrivers: 30, maxUsers: 5 },
  },
  {
    id: "b2f95d1b-58b9-4b4f-a1b7-f387f16ce94d",
    name: "Enterprise",
    price: "5999.00",
    billingCycle: "monthly",
    trialPeriodDays: 30,
    limits: { maxVehicles: 1000, maxDrivers: 1000, maxUsers: 50 },
  },
];
const record = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);
export function validatePlansResponse(response: unknown): PricingPlan[] {
  if (
    !record(response) ||
    !Array.isArray(response.data) ||
    response.data.length === 0
  )
    throw new Error("Invalid plan response");
  if (response.code !== undefined && response.code !== 200)
    throw new Error("Pricing API rejected the request");
  const ids = new Set<string>();
  const plans = response.data
    .map((item: unknown): PricingPlan => {
      if (
        !record(item) ||
        typeof item.id !== "string" ||
        !item.id.trim() ||
        ids.has(item.id) ||
        typeof item.name !== "string" ||
        !item.name.trim()
      )
        throw new Error("Invalid plan identity");
      ids.add(item.id);
      if (
        typeof item.price !== "string" ||
        !/^\d+(\.\d+)?$/.test(item.price) ||
        !Number.isFinite(Number(item.price)) ||
        Number(item.price) < 0
      )
        throw new Error("Invalid price");
      if (item.billingCycle !== "monthly" && item.billingCycle !== "yearly")
        throw new Error("Unsupported billing cycle");
      if (!record(item.limits)) throw new Error("Missing limits");
      for (const key of ["maxVehicles", "maxDrivers", "maxUsers"]) {
        const value = item.limits[key];
        if (
          value !== null &&
          (typeof value !== "number" ||
            !Number.isSafeInteger(value) ||
            value < 0)
        )
          throw new Error("Invalid limits");
      }
      if (
        item.trialPeriodDays !== undefined &&
        (typeof item.trialPeriodDays !== "number" ||
          !Number.isSafeInteger(item.trialPeriodDays) ||
          item.trialPeriodDays < 0)
      )
        throw new Error("Invalid trial");
      for (const key of ["isActive", "isSelfServe", "requiresCustomQuote"])
        if (item[key] !== undefined && typeof item[key] !== "boolean")
          throw new Error("Invalid plan flag");
      return {
        id: item.id,
        name: item.name.trim(),
        price: item.price,
        billingCycle: item.billingCycle,
        limits: {
          maxVehicles: item.limits.maxVehicles as number | null,
          maxDrivers: item.limits.maxDrivers as number | null,
          maxUsers: item.limits.maxUsers as number | null,
        },
        trialPeriodDays: item.trialPeriodDays as number | undefined,
        isActive: item.isActive as boolean | undefined,
        isSelfServe: item.isSelfServe as boolean | undefined,
        requiresCustomQuote: item.requiresCustomQuote as boolean | undefined,
      };
    })
    .filter((plan) => plan.isActive !== false);
  if (!plans.length) throw new Error("No active plans");
  return plans;
}
export type PricingSnapshot = {
  status: "loading" | "ready" | "fallback" | "expired";
  plans: PricingPlan[];
  expiresAt: number;
};
export const SERVER_PRICING_SNAPSHOT: PricingSnapshot = {
  status: "loading",
  plans: [],
  expiresAt: 0,
};
export function createPricingStore(
  fetchPlans: () => Promise<unknown>,
  now: () => number = Date.now,
) {
  let snapshot: PricingSnapshot = SERVER_PRICING_SNAPSHOT;
  let pending: Promise<void> | null = null;
  let expiry: ReturnType<typeof setTimeout> | undefined;
  let generation = 0;
  const listeners = new Set<() => void>();
  const publish = (value: PricingSnapshot) => {
    snapshot = value;
    listeners.forEach((fn) => fn());
  };
  function expire() {
    if (snapshot.status === "ready" && now() >= snapshot.expiresAt)
      publish({ status: "expired", plans: [], expiresAt: 0 });
  }
  function load(force = false): Promise<void> {
    expire();
    if (pending) return pending;
    if (!force && snapshot.status === "ready") return Promise.resolve();
    const request = ++generation;
    clearTimeout(expiry);
    publish({ status: "loading", plans: [], expiresAt: 0 });
    pending = Promise.resolve()
      .then(fetchPlans)
      .then((response) => {
        const plans = validatePlansResponse(response);
        if (request !== generation) return;
        publish({
          status: "ready",
          plans,
          expiresAt: now() + PRICING_CACHE_MS,
        });
        expiry = setTimeout(expire, PRICING_CACHE_MS);
      })
      .catch(() => {
        if (request === generation)
          publish({
            status: "fallback",
            plans: APPROVED_FALLBACK_PLANS,
            expiresAt: 0,
          });
      })
      .finally(() => {
        if (request === generation) pending = null;
      });
    return pending;
  }
  return {
    getSnapshot: () => snapshot,
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    load,
    refreshOnVisible: () => {
      expire();
      return snapshot.status === "expired" || snapshot.status === "loading"
        ? load()
        : Promise.resolve();
    },
    dispose: () => {
      generation++;
      pending = null;
      clearTimeout(expiry);
      listeners.clear();
    },
  };
}
export const pricingStore = createPricingStore(async () => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch("https://api.driveopsfleet.com/plans", {
      signal: controller.signal,
      cache: "no-store",
    });
    if (!response.ok) throw new Error("Pricing unavailable");
    return await response.json();
  } finally {
    clearTimeout(timeout);
  }
});
export function formatPlanPrice(plan: PricingPlan) {
  return plan.requiresCustomQuote
    ? "Contact sales"
    : new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2,
      }).format(Number(plan.price));
}
export function planLimitFeatures(plan: PricingPlan): string[] {
  return (["maxVehicles", "maxDrivers", "maxUsers"] as const).map(
    (key, index) => {
      const label = ["vehicles", "drivers", "ops users"][index];
      const value = plan.limits[key];
      return value === null ? `Unlimited ${label}` : `Up to ${value} ${label}`;
    },
  );
}
