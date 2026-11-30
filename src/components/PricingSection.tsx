import { Link } from "react-router-dom";
import { Check, ArrowRight, Loader2 } from "lucide-react";
import { usePricingPlans } from "@/hooks/use-pricing-plans";
import { formatPlanPrice, planLimitFeatures } from "@/lib/pricing/plans";
import { siteConfig } from "@/config/site";
import "./marketing/marketing.css";
export default function PricingSection({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { status, plans, retry } = usePricingPlans();
  const displayed = compact
    ? plans.filter((p) => Number(p.price) > 0 || p.requiresCustomQuote)
    : plans;
  const loading = status === "loading" || status === "expired";
  const count = compact ? 3 : 4;
  return (
    <section
      id="pricing"
      className={`mk-pricing ${compact ? "mk-pricing-compact" : ""}`}
      aria-label="DriveOps pricing"
    >
      <div className="mk-container mk-pricing-layout">
        <div className="mk-pricing-intro">
          <span className="mk-eyebrow">Pricing</span>
          <h2>
            Simple plans.
            <br />
            <span>Smarter fleet management.</span>
          </h2>
          <p>
            Choose a plan that fits your fleet operations and grow with
            DriveOps.
          </p>
          {compact && (
            <Link to="/pricing/" className="mk-text-link">
              Explore all plans, including Free <ArrowRight size={15} />
            </Link>
          )}
        </div>
        <div>
          <div
            className={`mk-plan-grid ${compact ? "" : "mk-plan-grid-all"}`}
            aria-busy={loading}
          >
            {loading
              ? Array.from({ length: count }, (_, i) => (
                  <article className="mk-plan mk-plan-loading" key={i}>
                    <Loader2 aria-hidden="true" className="mk-spin" />
                    <p>
                      {status === "expired"
                        ? "Pricing needs a refresh."
                        : "Loading current plans…"}
                    </p>
                    {status === "expired" && i === 0 && (
                      <button onClick={retry} className="mk-button">
                        Refresh pricing
                      </button>
                    )}
                  </article>
                ))
              : displayed.map((plan) => {
                  const popular = plan.name.toLowerCase() === "professional";
                  return (
                    <article
                      key={plan.id}
                      className={`mk-plan ${popular ? "mk-plan-popular" : ""}`}
                      data-plan-id={plan.id}
                    >
                      {popular && (
                        <span className="mk-popular">Featured plan</span>
                      )}
                      <div className="mk-plan-heading">
                        <h3>{plan.name}</h3>
                        <p>
                          {plan.requiresCustomQuote
                            ? "For tailored fleet requirements"
                            : "For your fleet operations"}
                        </p>
                        <div className="mk-plan-price">
                          {formatPlanPrice(plan)}
                          {!plan.requiresCustomQuote && (
                            <small>
                              /
                              {plan.billingCycle === "monthly"
                                ? "month"
                                : "year"}
                            </small>
                          )}
                        </div>
                        <small>
                          {plan.requiresCustomQuote
                            ? "Talk to our team"
                            : `Billed ${plan.billingCycle}`}
                        </small>
                      </div>
                      <ul>
                        {planLimitFeatures(plan).map((feature) => (
                          <li key={feature}>
                            <Check size={15} />
                            {feature}
                          </li>
                        ))}
                        {typeof plan.trialPeriodDays === "number" &&
                          plan.trialPeriodDays > 0 && (
                            <li>
                              <Check size={15} />
                              {plan.trialPeriodDays}-day free trial
                            </li>
                          )}
                      </ul>
                      {plan.requiresCustomQuote ||
                      plan.isSelfServe === false ? (
                        <Link className="mk-button" to="/contact/">
                          Contact sales
                        </Link>
                      ) : (
                        <a className="mk-button" href={siteConfig.signupUrl}>
                          Get started <ArrowRight size={15} />
                        </a>
                      )}
                    </article>
                  );
                })}
          </div>
          <div className="mk-pricing-status" aria-live="polite">
            {status === "fallback" ? (
              <>
                <span>
                  Showing approved fallback pricing. Confirm current terms
                  before subscribing.
                </span>
                <button onClick={retry}>Retry pricing</button>
              </>
            ) : status === "ready" ? (
              <span>
                Prices in INR. GST applicable. See all plan details on the
                pricing page.
              </span>
            ) : (
              <span>Card space is reserved while pricing is updated.</span>
            )}
          </div>
          {!loading && !displayed.length && (
            <p>
              No paid plans are currently available.{" "}
              <Link to="/contact/">Contact our team.</Link>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
