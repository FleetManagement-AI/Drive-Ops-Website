import { useEffect, useSyncExternalStore } from "react";
import { pricingStore, SERVER_PRICING_SNAPSHOT } from "@/lib/pricing/plans";
export function usePricingPlans() {
  const snapshot = useSyncExternalStore(
    pricingStore.subscribe,
    pricingStore.getSnapshot,
    () => SERVER_PRICING_SNAPSHOT,
  );
  useEffect(() => {
    void pricingStore.load();
    const visible = () => {
      if (document.visibilityState === "visible")
        void pricingStore.refreshOnVisible();
    };
    document.addEventListener("visibilitychange", visible);
    return () => document.removeEventListener("visibilitychange", visible);
  }, []);
  return {
    ...snapshot,
    retry: () => {
      void pricingStore.load(true);
    },
  };
}
