import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { MarketingBrand } from "./Navbar";
import { siteConfig } from "@/config/site";
import "./marketing/marketing.css";
const groups = [
  {
    name: "Product",
    links: [
      ["Features", "/product/"],
      ["Pricing", "/pricing/"],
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
    ],
  },
  {
    name: "Resources",
    links: [
      ["Fleet Care", "/product/maintenance/"],
      ["Compliance", "/product/compliance/"],
      ["FAQs", "/faq/"],
    ],
  },
  {
    name: "Company",
    links: [
      ["Contact", "/contact/"],
      ["Fleet Operations", "/fleet-management-software-india/"],
    ],
  },
  {
    name: "Legal",
    links: [
      ["Privacy Policy", "/privacy-policy/"],
      ["Terms & Conditions", "/terms-and-conditions/"],
    ],
  },
];
export default function Footer() {
  return (
    <footer className="mk-footer">
      <div className="mk-container">
        <div className="mk-footer-grid">
          <div className="mk-footer-brand">
            <MarketingBrand light />
            <p>
              A connected fleet operations platform for taxi fleets, travel
              operators and transport teams.
            </p>
            <div className="mk-social">
              <a
                aria-label="DriveOps on Instagram"
                href={siteConfig.social.instagram}
              >
                <FaInstagram />
              </a>
              <a
                aria-label="DriveOps on Facebook"
                href={siteConfig.social.facebook}
              >
                <FaFacebook />
              </a>
            </div>
          </div>
          {groups.map((group) => (
            <div className="mk-footer-links" key={group.name}>
              <h2>{group.name}</h2>
              {group.links.map(([name, href]) => (
                <Link key={name} to={href}>
                  {name}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="mk-footer-bottom">
          <span>
            © {new Date().getFullYear()} DriveOps. All rights reserved.
          </span>
          <a href={`mailto:${siteConfig.contact.email}`}>
            {siteConfig.contact.email}
          </a>
          <a href={`tel:${siteConfig.contact.telephone.replace(/\s/g, "")}`}>
            {siteConfig.contact.telephone}
          </a>
        </div>
      </div>
    </footer>
  );
}
