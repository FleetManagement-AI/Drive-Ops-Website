export default function HeroAtmosphere() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Rich directional sky gradient: airy light-blue on left for text contrast, deeper sky-blue on right */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(108deg, #F3F8FF 0%, #E4F0FF 34%, #BFE0FF 68%, #7EC2FA 100%)",
        }}
      />

      {/* Atmospheric depth glows */}
      <div
        className="absolute -top-32 right-[8%] h-[520px] w-[620px] rounded-full opacity-55 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.65) 0%, rgba(147,197,253,0.35) 55%, transparent 75%)",
        }}
      />
      <div
        className="absolute bottom-[14%] left-[28%] h-[360px] w-[540px] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(191,219,254,0.85) 0%, rgba(219,234,254,0.2) 65%, transparent 80%)",
        }}
      />

      {/* Subtle left-side diagonal light sheen */}
      <svg
        viewBox="0 0 1440 760"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-40"
      >
        <defs>
          <linearGradient id="hero-sheen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#DBEAFE" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <path d="M0 0 H760 Q580 340 420 760 H0 Z" fill="url(#hero-sheen)" />
      </svg>

      {/* Soft-focus distant city skyline */}
      <svg
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-[72px] h-32 w-full sm:bottom-[88px] sm:h-44 lg:bottom-[92px] lg:h-52"
      >
        <defs>
          <linearGradient id="skyline-far" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#DBEAFE" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="skyline-mid" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#BFDBFE" stopOpacity="0.12" />
          </linearGradient>
        </defs>
        {/* Far layer */}
        <path
          d="M0 240V165h42v-28h28v28h32v-54h38v54h24v-36h36v36h26v-72h46v72h30v-44h38v44h32v-86h52v86h28v-48h42v48h34v-66h44v66h30v-94h54v94h28v-52h46v52h32v-78h48v78h26v-42h42v42h34v-88h50v88h32v-54h44v54h36v-68h48v68h34v-96h52v96h36v-56h46v56h38v-74h50v74h48V240H0z"
          fill="url(#skyline-far)"
        />
        {/* Mid layer */}
        <path
          d="M0 240V182h58v-24h36v24h30v-42h44v42h28v-28h40v28h36v-58h50v58h32v-34h42v34h34v-62h48v62h30v-40h46v40h34v-74h52v74h30v-44h44v44h36v-52h48v52h32v-36h44v36h38v-66h52v66h30v-46h46v46h36v-58h48v58h42V240H0z"
          fill="url(#skyline-mid)"
        />
      </svg>

      {/* Soft greenery clusters framing the horizon behind the showcase */}
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-[64px] h-20 w-full sm:bottom-[78px] sm:h-28 lg:bottom-[82px] lg:h-32"
      >
        <defs>
          <linearGradient id="foliage-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4ADE80" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#16A34A" stopOpacity="0.92" />
          </linearGradient>
          <linearGradient id="foliage-deep" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#22C55E" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#15803D" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        {/* Right-center tree clusters behind dashboard & phone */}
        <g opacity="0.92">
          <circle cx="670" cy="112" r="34" fill="url(#foliage-grad)" />
          <circle cx="705" cy="98" r="42" fill="url(#foliage-deep)" />
          <circle cx="745" cy="114" r="30" fill="url(#foliage-grad)" />
          <circle cx="1295" cy="108" r="36" fill="url(#foliage-grad)" />
          <circle cx="1338" cy="88" r="48" fill="url(#foliage-deep)" />
          <circle cx="1385" cy="102" r="40" fill="url(#foliage-grad)" />
          <circle cx="1425" cy="116" r="32" fill="url(#foliage-deep)" />
        </g>
        {/* Subtle left-side foliage */}
        <g className="hidden lg:block" opacity="0.65">
          <circle cx="24" cy="126" r="24" fill="url(#foliage-grad)" />
          <circle cx="52" cy="134" r="18" fill="url(#foliage-deep)" />
        </g>
      </svg>

      {/* Bottom-left subtle wave + glossy curved highway road across bottom foreground */}
      <svg
        viewBox="0 0 1440 170"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-[108px] w-full sm:h-[132px] lg:h-[150px]"
      >
        <defs>
          <linearGradient id="wave-left" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#BFDBFE" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="road-surface" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#DBEAFE" stopOpacity="0.4" />
            <stop offset="28%" stopColor="#93C5FD" stopOpacity="0.65" />
            <stop offset="65%" stopColor="#3B82F6" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.92" />
          </linearGradient>
          <linearGradient id="road-sheen" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.35" />
            <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#0F172A" stopOpacity="0.16" />
          </linearGradient>
        </defs>

        {/* Soft decorative wave at bottom-left */}
        <path
          d="M0 98 Q260 56 560 94 T1120 82 L1440 90 L1440 170 L0 170 Z"
          fill="url(#wave-left)"
        />

        {/* Sweeping curved road */}
        <path
          d="M0 124 Q380 86 790 96 T1440 64 L1440 170 L0 170 Z"
          fill="url(#road-surface)"
        />
        <path
          d="M0 124 Q380 86 790 96 T1440 64 L1440 170 L0 170 Z"
          fill="url(#road-sheen)"
        />

        {/* Crisp road shoulder line */}
        <path
          d="M0 125 Q380 87 790 97 T1440 65"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeOpacity="0.55"
        />

        {/* Sweeping lane divider */}
        <path
          d="M280 144 Q680 116 1060 122 T1440 98"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeDasharray="22 18"
          strokeOpacity="0.72"
        />
      </svg>
    </div>
  )
}
