import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import "./marketing/marketing.css";
const groups = [
  {
    name: "Features",
    links: [
      ["Platform overview", "/product/"],
      ["Trip Management", "/product/trips-dispatch/"],
      ["Vehicle Management", "/product/vehicles/"],
      ["Driver Management", "/product/drivers/"],
      ["Trip Scheduling", "/product/recurring-trips/"],
      ["Live Vehicle Tracking", "/product/live-fleet/"],
      ["Automated Notifications", "/product/notifications/"],
      ["Driver App", "/product/driver-app/"],
    ],
  },
  {
    name: "Solutions",
    links: [
      ["Taxi Fleets", "/solutions/taxi-cab-fleets/"],
      ["Travel Operators", "/solutions/travel-tour-operators/"],
      ["Corporate Fleets", "/solutions/corporate-transport/"],
      ["Self-Drive Rentals", "/solutions/self-drive-rentals/"],
      ["Goods Transport", "/solutions/goods-transport/"],
    ],
  },
  {
    name: "Resources",
    links: [
      ["FAQs", "/faq/"],
      ["Fleet Care", "/product/maintenance/"],
      ["Compliance Management", "/product/compliance/"],
      ["Fuel Logs", "/product/fuel/"],
      ["Review Management", "/product/reviews/"],
      ["Customers", "/product/customers/"],
      ["Trip Sheets", "/product/trip-sheets/"],
      ["Operational Visibility", "/product/analytics/"],
      ["Alerts", "/product/alerts/"],
      ["Rental Operations", "/product/rentals/"],
    ],
  },
  {
    name: "Company",
    links: [
      ["Contact our team", "/contact/"],
      ["Privacy Policy", "/privacy-policy/"],
      ["Terms & Conditions", "/terms-and-conditions/"],
    ],
  },
];
export function MarketingBrand({ light = false }: { light?: boolean }) {
  return (
    <Link
      to="/"
      className={`mk-brand ${light ? "mk-brand-light" : ""}`}
      aria-label="DriveOps home"
    >
      <img
        src={`/logo/driveops-logo-${light ? "white" : "blue"}-edited.png`}
        width="30"
        height="38"
        alt=""
      />
      <span>DriveOps</span>
    </Link>
  );
}
export default function Navbar() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const root = useRef<HTMLElement>(null);
  const triggers = useRef<Record<string, HTMLButtonElement | null>>({});
  const mobileTrigger = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [location.pathname, location.hash]);
  useEffect(() => {
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) {
        setOpen(null);
        setMobile(false);
      }
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);
  function escape(event: React.KeyboardEvent) {
    if (event.key !== "Escape") return;
    if (open) {
      triggers.current[open]?.focus();
      setOpen(null);
    } else if (mobile) {
      setMobile(false);
      mobileTrigger.current?.focus();
    }
  }
  return (
    <header
      className="mk-header"
      ref={root}
      onKeyDown={escape}
      onBlur={(event) => {
        if (
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget as Node)
        ) {
          setOpen(null);
          setMobile(false);
        }
      }}
    >
      <div className="mk-container mk-header-inner">
        <MarketingBrand />
        <nav
          id="mobile-nav"
          aria-label="Main navigation"
          className={`mk-nav ${mobile ? "mk-nav-open" : ""}`}
        >
          <Link to="/">Home</Link>
          {groups.map((group, index) => (
            <div className="mk-nav-unit" key={group.name}>
              {index === 2 && (
                <Link className="mk-nav-pricing" to="/pricing/">
                  Pricing
                </Link>
              )}
              <div
                className="mk-disclosure"
                onBlur={(event) => {
                  if (
                    event.relatedTarget &&
                    !event.currentTarget.contains(event.relatedTarget as Node)
                  )
                    setOpen((current) =>
                      current === group.name ? null : current,
                    );
                }}
              >
                <button
                  type="button"
                  ref={(el) => {
                    triggers.current[group.name] = el;
                  }}
                  aria-expanded={open === group.name}
                  aria-controls={`mk-menu-${group.name}`}
                  onClick={() =>
                    setOpen(open === group.name ? null : group.name)
                  }
                >
                  {group.name}
                  <ChevronDown size={12} />
                </button>
                <div
                  id={`mk-menu-${group.name}`}
                  className="mk-dropdown"
                  hidden={open !== group.name}
                >
                  {group.links.map(([label, href]) => (
                    <Link key={label} to={href}>
                      {label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
          <a className="mk-mobile-login" href={siteConfig.loginUrl}>
            Log in
          </a>
        </nav>
        <div className="mk-header-actions">
          <a className="mk-login" href={siteConfig.loginUrl}>
            Log in
          </a>
          <a className="mk-button" href={siteConfig.signupUrl}>
            Get started <ArrowRight size={14} />
          </a>
          <button
            className="mk-mobile-toggle"
            ref={mobileTrigger}
            aria-controls="mobile-nav"
            aria-expanded={mobile}
            aria-label={
              mobile ? "Close navigation menu" : "Open navigation menu"
            }
            onClick={() => {
              setMobile(!mobile);
              setOpen(null);
            }}
          >
            {mobile ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
