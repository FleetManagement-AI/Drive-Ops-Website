import { act } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it, vi } from "vitest";
import PricingSection from "@/components/PricingSection";
import PricingTeaserSection from "@/components/PricingTeaserSection";
import { APPROVED_FALLBACK_PLANS } from "@/lib/pricing/plans";
const mocked = vi.hoisted(() => ({
  status: "ready",
  plans: [] as unknown[],
  retry: vi.fn(),
}));
vi.mock("@/hooks/use-pricing-plans", () => ({ usePricingPlans: () => mocked }));
Object.defineProperty(globalThis, "IS_REACT_ACT_ENVIRONMENT", {
  value: true,
  writable: true,
  configurable: true,
});
let cleanup = () => {};
afterEach(() => {
  act(() => cleanup());
  document.body.innerHTML = "";
  mocked.status = "ready";
  mocked.plans = [];
});
it("renders matching real prices, limits and signup destinations on both pricing surfaces", () => {
  mocked.plans = APPROVED_FALLBACK_PLANS;
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  cleanup = () => root.unmount();
  act(() =>
    root.render(
      <MemoryRouter
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <div data-testid="home">
          <PricingTeaserSection />
        </div>
        <div data-testid="pricing">
          <PricingSection />
        </div>
      </MemoryRouter>,
    ),
  );
  for (const plan of APPROVED_FALLBACK_PLANS.filter(
    (p) => Number(p.price) > 0,
  )) {
    const home = host.querySelector(
      `[data-testid="home"] [data-plan-id="${plan.id}"]`,
    )!;
    const pricing = host.querySelector(
      `[data-testid="pricing"] [data-plan-id="${plan.id}"]`,
    )!;
    expect(home.querySelector(".mk-plan-price")?.textContent).toBe(
      pricing.querySelector(".mk-plan-price")?.textContent,
    );
    expect(home.querySelector("ul")?.textContent).toBe(
      pricing.querySelector("ul")?.textContent,
    );
    expect(home.querySelector("a")?.href).toBe(
      "https://app.driveopsfleet.com/signup",
    );
  }
  expect(host.querySelectorAll('[data-testid="home"] article')).toHaveLength(3);
  expect(host.querySelectorAll('[data-testid="pricing"] article')).toHaveLength(
    4,
  );
});
it("reserves the same card classes and count during loading and exposes fallback notice and retry", () => {
  mocked.status = "loading";
  mocked.plans = [];
  const host = document.createElement("div");
  const root = createRoot(host);
  cleanup = () => root.unmount();
  act(() =>
    root.render(
      <MemoryRouter
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <PricingTeaserSection />
      </MemoryRouter>,
    ),
  );
  expect(host.querySelectorAll(".mk-plan-loading")).toHaveLength(3);
  expect(host.querySelector('[aria-busy="true"]')).not.toBeNull();
  mocked.status = "fallback";
  mocked.plans = APPROVED_FALLBACK_PLANS;
  act(() =>
    root.render(
      <MemoryRouter
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <PricingTeaserSection />
      </MemoryRouter>,
    ),
  );
  expect(host.textContent).toContain("approved fallback pricing");
  const retry = [...host.querySelectorAll("button")].find(
    (b) => b.textContent === "Retry pricing",
  )!;
  act(() => retry.click());
  expect(mocked.retry).toHaveBeenCalled();
});
