import {
  Bell,
  CarFront,
  Check,
  ChevronRight,
  ClipboardList,
  LayoutDashboard,
  MapPin,
  Navigation,
  Route,
  Settings,
  Users,
} from "lucide-react";
export function FleetMap() {
  return (
    <div
      className="mk-map"
      role="img"
      aria-label="Illustrative map showing sample routes and demo vehicles, not real locations"
    >
      <svg viewBox="0 0 360 240" preserveAspectRatio="none" aria-hidden="true">
        <rect width="360" height="240" fill="#edf5ed" />
        <path d="M0 0H73L35 70 53 160 0 180Z" fill="#cde8fb" />
        <path
          d="M180 0L220 60 190 125 250 180 215 240M95 0L110 90 80 160 130 240M305 0L285 80 340 160 300 240M0 110L360 45M0 185L360 125M85 240L360 205"
          stroke="white"
          strokeWidth="13"
          fill="none"
        />
        <path
          d="M60 0L120 240M0 60L360 190M140 0L360 90M210 240L355 0"
          stroke="#d4e3d4"
          strokeWidth="3"
        />
        <path
          d="M110 90C150 75 165 120 200 125S230 175 285 180"
          fill="none"
          stroke="#a9c9ff"
          strokeWidth="12"
        />
        <path
          d="M110 90C150 75 165 120 200 125S230 175 285 180"
          fill="none"
          stroke="#2563eb"
          strokeWidth="4"
        />
      </svg>
      <span className="mk-map-label mk-map-label-a">Sample route A</span>
      <span className="mk-map-label mk-map-label-b">Demo vehicle 01</span>
      <CarFront className="mk-car-pin pin-one" aria-hidden="true" />
      <CarFront className="mk-car-pin pin-two" aria-hidden="true" />
      <CarFront className="mk-car-pin pin-three" aria-hidden="true" />
    </div>
  );
}
export function DriverPhone({
  map = false,
  className = "",
  priority = false,
}: {
  map?: boolean;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`mk-phone ${className}`}
      aria-label={
        map
          ? "Illustrative Driver App trip map"
          : "Illustrative Driver App assigned trips"
      }
    >
      <img
        src="/images/redesign/driver-device-frame.webp"
        srcSet="/images/redesign/driver-device-frame-300.webp 300w, /images/redesign/driver-device-frame.webp 600w"
        sizes="(max-width: 600px) 165px, 190px"
        alt=""
        width="600"
        height="1066"
        loading={priority ? "eager" : "lazy"}
        {...(priority ? { fetchpriority: "high" } : {})}
      />
      <div className="mk-phone-screen">
        <div className="mk-phone-logo">
          <img
            src="/logo/driveops-logo-blue-edited.png"
            width="15"
            height="19"
            alt=""
          />
          <span>
            DriveOps<small>Driver App preview</small>
          </span>
        </div>
        {map ? (
          <>
            <h3>Sample route A</h3>
            <FleetMap />
            <span className="mk-tag">Illustrative trip</span>
            <h4>Demo trip 01</h4>
            <p>Sample pickup → Sample destination</p>
            <div className="mk-phone-action">
              <Navigation size={12} />
              Journey details
            </div>
          </>
        ) : (
          <>
            <p className="mk-phone-greeting">
              Good morning,
              <br />
              <strong>Demo driver</strong>
            </p>
            <div className="mk-phone-counts">
              <span>
                My trips<b>3</b>
              </span>
              <span>
                Today<b>1 active</b>
              </span>
            </div>
            <small>Next trip</small>
            <h4>Demo trip 01</h4>
            <p>Sample route A</p>
            <p>Pickup: 09:30 AM</p>
            <div className="mk-phone-links">
              <span>
                <ClipboardList />
                All trips
                <ChevronRight />
              </span>
              <span>
                <Bell />
                Notifications<b>2</b>
              </span>
              <span>
                <Route />
                My schedule
                <ChevronRight />
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
export default function ProductPreview() {
  return (
    <figure className="mk-product-preview">
      <div className="mk-preview-stage">
        <div className="mk-dashboard">
          <aside className="mk-dashboard-sidebar">
            <b>DriveOps</b>
            {[
              [LayoutDashboard, "Dashboard"],
              [Route, "Trips"],
              [CarFront, "Vehicles"],
              [Users, "Drivers"],
              [MapPin, "Tracking"],
              [ClipboardList, "Trip sheets"],
              [Settings, "Settings"],
            ].map(([Icon, name], index) => {
              const I = Icon as typeof CarFront;
              return (
                <span
                  key={String(name)}
                  className={index === 0 ? "active" : ""}
                >
                  <I />
                  {String(name)}
                </span>
              );
            })}
          </aside>
          <div className="mk-dashboard-content">
            <div className="mk-dashboard-title">
              <h3>Fleet overview</h3>
              <span>Demo workspace</span>
            </div>
            <div className="mk-dashboard-kpis">
              {[
                [CarFront, "46", "Demo vehicles"],
                [ClipboardList, "32", "Sample trips"],
                [Check, "38", "Available"],
                [Settings, "4", "In maintenance"],
              ].map(([Icon, value, label]) => {
                const I = Icon as typeof CarFront;
                return (
                  <div key={String(label)}>
                    <I />
                    <span>
                      <b>{String(value)}</b>
                      <small>{String(label)}</small>
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="mk-dashboard-lower">
              <div className="mk-map-panel">
                <h4>Illustrative vehicle tracking</h4>
                <FleetMap />
              </div>
              <div className="mk-dashboard-trip-panel">
                <h4>Sample trips</h4>
                {[
                  ["Demo trip 01", "In progress"],
                  ["Demo trip 02", "Assigned"],
                  ["Demo trip 03", "Scheduled"],
                ].map(([name, status]) => (
                  <div className="mk-dashboard-trip" key={name}>
                    <CarFront />
                    <span>
                      <b>{name}</b>
                      <small>Sample route A</small>
                    </span>
                    <em>{status}</em>
                  </div>
                ))}
                <div className="mk-mini-chart">
                  <h4>Sample trip activity</h4>
                  <div>
                    {[30, 50, 40, 75, 60, 90, 70].map((height, index) => (
                      <span key={index} style={{ height: `${height}%` }} />
                    ))}
                  </div>
                  <small>Illustrative operational summary</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mk-notification">
          <span>
            <Bell size={18} />
          </span>
          <div>
            <b>New demo trip assigned</b>
            <small>Demo trip 01 · Sample route A</small>
          </div>
          <i aria-hidden="true" />
        </div>
        <DriverPhone className="mk-hero-phone" priority />
      </div>
      <figcaption>
        Illustrative fleet data — not live customer activity.
      </figcaption>
    </figure>
  );
}
