import type { SVGProps } from "react"

export function SkylineBackdrop({
  className = "",
  tone = "light",
}: {
  className?: string
  tone?: "light" | "dark"
}) {
  const fill = tone === "dark" ? "rgba(255,255,255,0.10)" : "rgba(191,219,254,0.45)"
  const fill2 = tone === "dark" ? "rgba(255,255,255,0.06)" : "rgba(219,234,254,0.55)"
  return (
    <svg
      viewBox="0 0 1200 180"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M0 180V120h48V92h34v28h28V68h44v52h24V82h38v38h32V52h52v68h26V96h40v24h36V64h46v56h30V88h42v32h34V58h48v62h28V76h44v44h32V98h38v22h36V66h50v54h28V84h44v36h30V72h46v48h34V94h42v26h38V62h44v58h32v60H0z"
        fill={fill2}
      />
      <path
        d="M0 180V136h64v-24h42v24h36V96h48v40h32v-28h44v28h40V84h54v52h34v-22h46v22h38V92h50v44h36v-30h42v30h44V80h52v56h34v-26h48v26h40V98h46v38h38v-20h44v20h40V88h48v48h56v44H0z"
        fill={fill}
      />
    </svg>
  )
}

export function CurvedRoadForeground({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 160"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="road-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#DBEAFE" stopOpacity="0.45" />
          <stop offset="50%" stopColor="#93C5FD" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.5" />
        </linearGradient>
      </defs>
      <path d="M0 95 Q380 55 820 88 T1440 68 L1440 160 L0 160 Z" fill="url(#road-grad)" />
      <path
        d="M0 118 Q420 82 880 112 T1440 94"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeDasharray="16 14"
        opacity="0.7"
      />
    </svg>
  )
}

export function TreeAccent({ className = "h-12 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 60" className={className} aria-hidden="true">
      <rect x="21" y="38" width="6" height="18" rx="3" fill="#64748B" opacity="0.55" />
      <circle cx="24" cy="24" r="16" fill="#22C55E" opacity="0.85" />
      <circle cx="17" cy="28" r="11" fill="#16A34A" opacity="0.9" />
      <circle cx="31" cy="28" r="11" fill="#4ADE80" opacity="0.85" />
    </svg>
  )
}

export function VectorSedan({ className = "w-36 h-20" }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 90" className={className} aria-hidden="true">
      <ellipse cx="90" cy="78" rx="74" ry="7" fill="#102A56" opacity="0.14" />
      <path
        d="M22 58c2-10 10-16 22-18l18-16c6-5 14-7 25-7h26c12 0 21 4 28 12l12 13c11 2 17 7 18 16v6c0 4-3 7-7 7H27c-4 0-7-3-7-7l2-6z"
        fill="#F8FAFC"
        stroke="#CBD5E1"
        strokeWidth="2"
      />
      <path
        d="M58 40l15-13c4-3 9-4 16-4h24c8 0 14 2 19 8l9 9H58z"
        fill="#BFDBFE"
      />
      <rect x="94" y="23" width="4" height="17" fill="#93C5FD" />
      <path d="M18 56h145v6H18z" fill="#E2E8F0" opacity="0.65" />
      <rect x="155" y="48" width="11" height="6" rx="3" fill="#60A5FA" />
      <rect x="18" y="49" width="8" height="5" rx="2.5" fill="#F87171" />
      <circle cx="52" cy="68" r="13" fill="#1E293B" />
      <circle cx="52" cy="68" r="6" fill="#CBD5E1" />
      <circle cx="132" cy="68" r="13" fill="#1E293B" />
      <circle cx="132" cy="68" r="6" fill="#CBD5E1" />
    </svg>
  )
}

export function VectorYellowTaxi({ className = "w-36 h-20" }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 90" className={className} aria-hidden="true">
      <ellipse cx="90" cy="78" rx="74" ry="7" fill="#102A56" opacity="0.14" />
      <rect x="76" y="13" width="26" height="9" rx="3" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.5" />
      <path
        d="M22 58c2-10 10-16 22-18l18-16c6-5 14-7 25-7h26c12 0 21 4 28 12l12 13c11 2 17 7 18 16v6c0 4-3 7-7 7H27c-4 0-7-3-7-7l2-6z"
        fill="#FACC15"
        stroke="#EAB308"
        strokeWidth="2"
      />
      <path d="M58 40l15-13c4-3 9-4 16-4h24c8 0 14 2 19 8l9 9H58z" fill="#DBEAFE" />
      <rect x="94" y="23" width="4" height="17" fill="#93C5FD" />
      <rect x="64" y="48" width="48" height="6" rx="2" fill="#1E293B" opacity="0.8" />
      <rect x="155" y="48" width="10" height="6" rx="3" fill="#FEF08A" />
      <circle cx="52" cy="68" r="13" fill="#1E293B" />
      <circle cx="52" cy="68" r="6" fill="#E2E8F0" />
      <circle cx="132" cy="68" r="13" fill="#1E293B" />
      <circle cx="132" cy="68" r="6" fill="#E2E8F0" />
    </svg>
  )
}

export function VectorVan({ className = "w-36 h-20" }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 90" className={className} aria-hidden="true">
      <ellipse cx="90" cy="78" rx="74" ry="7" fill="#102A56" opacity="0.14" />
      <path
        d="M22 30c0-7 6-13 13-13h84c11 0 20 5 26 14l15 20c3 4 5 8 5 13v4c0 4-3 7-7 7H29c-4 0-7-3-7-7V30z"
        fill="#FFFFFF"
        stroke="#CBD5E1"
        strokeWidth="2"
      />
      <rect x="34" y="25" width="32" height="18" rx="4" fill="#BFDBFE" />
      <rect x="72" y="25" width="32" height="18" rx="4" fill="#BFDBFE" />
      <path d="M110 25h22l14 18h-36V25z" fill="#93C5FD" />
      <path d="M22 52h143v6H22z" fill="#2563EB" opacity="0.85" />
      <circle cx="52" cy="69" r="12.5" fill="#1E293B" />
      <circle cx="52" cy="69" r="5.5" fill="#CBD5E1" />
      <circle cx="134" cy="69" r="12.5" fill="#1E293B" />
      <circle cx="134" cy="69" r="5.5" fill="#CBD5E1" />
    </svg>
  )
}

export function VectorTourBus({ className = "w-40 h-20" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 90" className={className} aria-hidden="true">
      <ellipse cx="100" cy="79" rx="84" ry="6.5" fill="#102A56" opacity="0.15" />
      <path
        d="M16 24c0-7 6-12 13-12h132c10 0 18 6 21 15l6 22c1 4 1 8 1 12v4c0 4-3 7-7 7H23c-4 0-7-3-7-7V24z"
        fill="#FFFFFF"
        stroke="#CBD5E1"
        strokeWidth="2"
      />
      <path d="M16 49h172v10H16z" fill="#2563EB" />
      <rect x="26" y="20" width="24" height="22" rx="4" fill="#BFDBFE" />
      <rect x="54" y="20" width="24" height="22" rx="4" fill="#BFDBFE" />
      <rect x="82" y="20" width="24" height="22" rx="4" fill="#BFDBFE" />
      <rect x="110" y="20" width="24" height="22" rx="4" fill="#BFDBFE" />
      <path d="M140 20h28l10 22h-38V20z" fill="#93C5FD" />
      <circle cx="52" cy="70" r="12" fill="#1E293B" />
      <circle cx="52" cy="70" r="5.5" fill="#CBD5E1" />
      <circle cx="146" cy="70" r="12" fill="#1E293B" />
      <circle cx="146" cy="70" r="5.5" fill="#CBD5E1" />
    </svg>
  )
}

export function VectorGoodsTruck({ className = "w-36 h-20" }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 90" className={className} aria-hidden="true">
      <ellipse cx="90" cy="78" rx="74" ry="7" fill="#102A56" opacity="0.14" />
      <rect x="16" y="18" width="96" height="48" rx="7" fill="#FDE68A" stroke="#F59E0B" strokeWidth="2" />
      <path d="M28 30h72M28 42h52" stroke="#D97706" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
      <path
        d="M112 32h28c7 0 13 4 17 10l8 14v10c0 3-2 5-5 5h-48V32z"
        fill="#2563EB"
      />
      <path d="M122 37h18l11 14h-29V37z" fill="#DBEAFE" />
      <rect x="16" y="62" width="149" height="6" rx="3" fill="#334155" />
      <circle cx="48" cy="70" r="12" fill="#1E293B" />
      <circle cx="48" cy="70" r="5" fill="#CBD5E1" />
      <circle cx="140" cy="70" r="12" fill="#1E293B" />
      <circle cx="140" cy="70" r="5" fill="#CBD5E1" />
    </svg>
  )
}

export function EcosystemConsoleVector() {
  return (
    <svg viewBox="0 0 140 92" className="h-20 w-full" aria-hidden="true">
      <rect x="20" y="10" width="100" height="62" rx="8" fill="#1E293B" />
      <rect x="25" y="15" width="90" height="52" rx="4" fill="#EFF6FF" />
      <rect x="30" y="20" width="22" height="42" rx="3" fill="#2563EB" opacity="0.14" />
      <rect x="57" y="20" width="52" height="14" rx="3" fill="#FFFFFF" />
      <path d="M62 29l10-5 10 3 12-6 10 4" fill="none" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="57" y="38" width="24" height="24" rx="3" fill="#DBEAFE" />
      <rect x="85" y="38" width="24" height="24" rx="3" fill="#FFFFFF" />
      <path d="M10 74h120l-6 8H16l-6-8z" fill="#94A3B8" />
    </svg>
  )
}

export function EcosystemDriverVector() {
  return (
    <svg viewBox="0 0 140 92" className="h-20 w-full" aria-hidden="true">
      <circle cx="58" cy="48" r="34" fill="#EFF6FF" />
      <path d="M40 31c0-9 8-15 18-15s18 6 18 15H40z" fill="#1D4ED8" />
      <rect x="53" y="23" width="28" height="5" rx="2.5" fill="#1E40AF" />
      <circle cx="58" cy="42" r="13" fill="#FDBA74" />
      <path d="M35 80c2-15 11-22 23-22s21 7 23 22H35z" fill="#2563EB" />
      <rect x="84" y="26" width="30" height="52" rx="6" fill="#0F172A" />
      <rect x="87" y="31" width="24" height="42" rx="3" fill="#EFF6FF" />
      <rect x="91" y="37" width="16" height="8" rx="2" fill="#2563EB" />
      <rect x="91" y="49" width="16" height="10" rx="2" fill="#22C55E" />
    </svg>
  )
}

export function EcosystemCustomerVector() {
  return (
    <svg viewBox="0 0 140 92" className="h-20 w-full" aria-hidden="true">
      <circle cx="82" cy="48" r="34" fill="#EFF6FF" />
      <circle cx="82" cy="40" r="13" fill="#FDBA74" />
      <path d="M68 38c0-11 8-18 15-18s14 7 14 18c-3-5-8-7-14-7s-11 2-15 7z" fill="#1E293B" />
      <path d="M59 80c2-15 11-22 23-22s21 7 23 22H59z" fill="#64748B" />
      <rect x="28" y="28" width="26" height="46" rx="5" fill="#1E293B" />
      <rect x="31" y="32" width="20" height="36" rx="3" fill="#DBEAFE" />
      <path
        d="M41 12c-6 0-11 5-11 11 0 8 11 18 11 18s11-10 11-18c0-6-5-11-11-11z"
        fill="#2563EB"
      />
      <circle cx="41" cy="23" r="4" fill="#FFFFFF" />
    </svg>
  )
}

export function DriverAvatarPortrait({ className = "h-24 w-24" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <circle cx="60" cy="60" r="56" fill="#DBEAFE" />
      <path d="M24 106c5-20 18-30 36-30s31 10 36 30" fill="#2563EB" />
      <circle cx="60" cy="54" r="20" fill="#FDBA74" />
      <path d="M38 44c2-13 11-20 22-20s20 7 22 20H38z" fill="#1D4ED8" />
      <rect x="52" y="36" width="38" height="6" rx="3" fill="#1E40AF" />
      <text x="60" y="36" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700" fontFamily="sans-serif">
        D
      </text>
      <circle cx="53" cy="54" r="2.2" fill="#1E293B" />
      <circle cx="67" cy="54" r="2.2" fill="#1E293B" />
      <path d="M54 63c3 3 9 3 12 0" fill="none" stroke="#9A3412" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

export function CapabilityBadgeSvg({
  kind,
  ...props
}: {
  kind: "vehicles" | "drivers" | "compliance" | "fuel" | "maintenance" | "rentals" | "analytics"
} & SVGProps<SVGSVGElement>) {
  switch (kind) {
    case "vehicles":
      return (
        <svg viewBox="0 0 56 56" {...props} aria-hidden="true">
          <rect width="56" height="56" rx="14" fill="#EFF6FF" />
          <path d="M12 34l4-10c1-3 4-4 7-4h10c3 0 6 1 7 4l4 10v5H12v-5z" fill="#2563EB" />
          <rect x="18" y="23" width="20" height="7" rx="2" fill="#DBEAFE" />
          <circle cx="19" cy="40" r="4" fill="#102A56" />
          <circle cx="37" cy="40" r="4" fill="#102A56" />
        </svg>
      )
    case "drivers":
      return (
        <svg viewBox="0 0 56 56" {...props} aria-hidden="true">
          <rect width="56" height="56" rx="14" fill="#EFF6FF" />
          <circle cx="28" cy="22" r="8" fill="#2563EB" />
          <path d="M15 43c2-8 7-12 13-12s11 4 13 12H15z" fill="#1D4ED8" />
        </svg>
      )
    case "compliance":
      return (
        <svg viewBox="0 0 56 56" {...props} aria-hidden="true">
          <rect width="56" height="56" rx="14" fill="#ECFDF5" />
          <path d="M28 11l14 5v11c0 9-6 15-14 18-8-3-14-9-14-18V16l14-5z" fill="#16A34A" />
          <path d="M22 28l4 4 8-8" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case "fuel":
      return (
        <svg viewBox="0 0 56 56" {...props} aria-hidden="true">
          <rect width="56" height="56" rx="14" fill="#FFFBEB" />
          <rect x="16" y="14" width="18" height="28" rx="4" fill="#F59E0B" />
          <rect x="19" y="18" width="12" height="9" rx="2" fill="#FEF3C7" />
          <path d="M34 22h4c2 0 3 2 3 4v11c0 2-2 3-3 3h-1" fill="none" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )
    case "maintenance":
      return (
        <svg viewBox="0 0 56 56" {...props} aria-hidden="true">
          <rect width="56" height="56" rx="14" fill="#FFF7ED" />
          <path
            d="M36 16a8 8 0 0 0-9 9l-10 10a3 3 0 0 0 4 4l10-10a8 8 0 0 0 9-9l-4 4-4-4 4-4z"
            fill="#F97316"
          />
        </svg>
      )
    case "rentals":
      return (
        <svg viewBox="0 0 56 56" {...props} aria-hidden="true">
          <rect width="56" height="56" rx="14" fill="#F5F3FF" />
          <rect x="14" y="16" width="28" height="26" rx="5" fill="#7C3AED" />
          <rect x="14" y="23" width="28" height="19" rx="4" fill="#EDE9FE" />
          <circle cx="23" cy="32" r="3" fill="#7C3AED" />
          <circle cx="33" cy="32" r="3" fill="#7C3AED" />
        </svg>
      )
    case "analytics":
      return (
        <svg viewBox="0 0 56 56" {...props} aria-hidden="true">
          <rect width="56" height="56" rx="14" fill="#EFF6FF" />
          <rect x="15" y="30" width="6" height="12" rx="2" fill="#93C5FD" />
          <rect x="25" y="23" width="6" height="19" rx="2" fill="#3B82F6" />
          <rect x="35" y="16" width="6" height="26" rx="2" fill="#1D4ED8" />
        </svg>
      )
  }
}

export function StepVector({ step }: { step: "1" | "2" | "3" }) {
  if (step === "1") {
    return (
      <svg viewBox="0 0 80 56" className="h-12 w-16" aria-hidden="true">
        <rect x="8" y="8" width="64" height="40" rx="8" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="1.5" />
        <rect x="16" y="16" width="20" height="24" rx="4" fill="#2563EB" />
        <rect x="42" y="18" width="22" height="5" rx="2.5" fill="#93C5FD" />
        <rect x="42" y="27" width="16" height="5" rx="2.5" fill="#BFDBFE" />
        <rect x="42" y="36" width="18" height="4" rx="2" fill="#CBD5E1" />
      </svg>
    )
  }
  if (step === "2") {
    return (
      <svg viewBox="0 0 80 56" className="h-12 w-16" aria-hidden="true">
        <rect x="8" y="10" width="64" height="36" rx="8" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="1.5" />
        <rect x="15" y="18" width="50" height="8" rx="3" fill="#FFFFFF" />
        <rect x="15" y="30" width="50" height="8" rx="3" fill="#FFFFFF" />
        <circle cx="22" cy="22" r="2.5" fill="#2563EB" />
        <circle cx="22" cy="34" r="2.5" fill="#16A34A" />
        <rect x="44" y="20" width="16" height="4" rx="2" fill="#93C5FD" />
        <rect x="44" y="32" width="16" height="4" rx="2" fill="#86EFAC" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 80 56" className="h-12 w-16" aria-hidden="true">
      <rect x="8" y="10" width="64" height="36" rx="8" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="1.5" />
      <path d="M18 35c12-12 28-4 42-14" fill="none" stroke="#2563EB" strokeWidth="2.5" strokeDasharray="4 3" strokeLinecap="round" />
      <circle cx="18" cy="35" r="4" fill="#2563EB" />
      <circle cx="60" cy="21" r="4" fill="#16A34A" />
    </svg>
  )
}
