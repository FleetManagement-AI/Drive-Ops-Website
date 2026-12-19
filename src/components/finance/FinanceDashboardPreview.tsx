import {
  ArrowRight,
  BarChart2,
  Bell,
  Calendar,
  CalendarCheck,
  Car,
  ChevronDown,
  CreditCard,
  Fuel,
  LayoutDashboard,
  Settings,
  Users,
  Wrench,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

type SidebarNavItem = {
  label: string
  icon: LucideIcon
  active?: boolean
}

const SIDEBAR_ITEMS: SidebarNavItem[] = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Trips", icon: CalendarCheck },
  { label: "Vehicles", icon: Car },
  { label: "Drivers", icon: Users },
  { label: "Finance", icon: CreditCard, active: true },
  { label: "Maintenance", icon: Wrench },
  { label: "Reports", icon: BarChart2 },
  { label: "Settings", icon: Settings },
]

type KpiCardItem = {
  label: string
  amount: string
  trend: string
  trendType: "up" | "warn" | "neutral"
  icon: LucideIcon
  iconWrapClass: string
  iconClass: string
  sparklineStroke: string
  sparklinePath: string
}

const KPI_CARDS: KpiCardItem[] = [
  {
    label: "Fuel Expenses",
    amount: "₹1,24,560",
    trend: "↑ 12%",
    trendType: "up",
    icon: Fuel,
    iconWrapClass: "bg-[#FEF3C7]",
    iconClass: "text-[#F59E0B]",
    sparklineStroke: "#10B981",
    sparklinePath: "M2 14 C 10 15, 16 10, 24 11 C 32 12, 38 6, 46 4",
  },
  {
    label: "Maintenance",
    amount: "₹48,900",
    trend: "↑ 8%",
    trendType: "warn",
    icon: Wrench,
    iconWrapClass: "bg-[#EFF6FF]",
    iconClass: "text-[#2563EB]",
    sparklineStroke: "#EF4444",
    sparklinePath: "M2 11 C 10 12, 16 14, 24 10 C 32 7, 38 12, 46 9",
  },
  {
    label: "Rental Income",
    amount: "₹3,86,000",
    trend: "↑ 18%",
    trendType: "up",
    icon: Car,
    iconWrapClass: "bg-[#ECFDF5]",
    iconClass: "text-[#10B981]",
    sparklineStroke: "#10B981",
    sparklinePath: "M2 15 C 12 14, 18 11, 26 9 C 34 8, 40 5, 46 3",
  },
  {
    label: "Payroll",
    amount: "₹1,92,000",
    trend: "→ 0%",
    trendType: "neutral",
    icon: Users,
    iconWrapClass: "bg-[#F5F3FF]",
    iconClass: "text-[#8B5CF6]",
    sparklineStroke: "#8B5CF6",
    sparklinePath: "M2 10 C 12 9, 20 11, 28 10 C 36 9, 41 10, 46 9",
  },
]

const TREND_SERIES = [
  { label: "Fuel", color: "#2563EB" },
  { label: "Maintenance", color: "#F59E0B" },
  { label: "Payroll", color: "#8B5CF6" },
  { label: "Others", color: "#10B981" },
]

const BREAKDOWN_ITEMS = [
  { label: "Fuel", percent: "42%", color: "#2563EB" },
  { label: "Maintenance", percent: "16%", color: "#F59E0B" },
  { label: "Payroll", percent: "26%", color: "#8B5CF6" },
  { label: "Others", percent: "16%", color: "#10B981" },
]

type TransactionRow = {
  title: string
  reference: string
  date: string
  amount: string
  icon: LucideIcon
  iconWrapClass: string
  iconClass: string
}

const RECENT_TRANSACTIONS: TransactionRow[] = [
  {
    title: "Fuel Refill",
    reference: "KL 07 AB 4581",
    date: "Dec 18, 2026",
    amount: "₹6,500",
    icon: Fuel,
    iconWrapClass: "bg-[#FEF3C7]",
    iconClass: "text-[#F59E0B]",
  },
  {
    title: "Vehicle Service",
    reference: "KL 07 AB 4581",
    date: "Dec 16, 2026",
    amount: "₹24,000",
    icon: Wrench,
    iconWrapClass: "bg-[#EFF6FF]",
    iconClass: "text-[#2563EB]",
  },
  {
    title: "Rental Settlement",
    reference: "Self Drive – 3 Days",
    date: "Dec 14, 2026",
    amount: "₹18,000",
    icon: Car,
    iconWrapClass: "bg-[#ECFDF5]",
    iconClass: "text-[#10B981]",
  },
]

type QuickActionItem = {
  label: string
  icon: LucideIcon
  cardBgClass: string
  iconWrapClass: string
  iconClass: string
  arrowClass: string
}

const QUICK_ACTIONS: QuickActionItem[] = [
  {
    label: "Add Fuel Log",
    icon: Fuel,
    cardBgClass: "bg-[#EFF6FF]/90 border-blue-100",
    iconWrapClass: "bg-[#DBEAFE]",
    iconClass: "text-[#2563EB]",
    arrowClass: "text-[#2563EB]",
  },
  {
    label: "Add Maintenance",
    icon: Wrench,
    cardBgClass: "bg-[#FFFBEB]/95 border-amber-100",
    iconWrapClass: "bg-[#FEF3C7]",
    iconClass: "text-[#F59E0B]",
    arrowClass: "text-[#F59E0B]",
  },
  {
    label: "Add Settlement",
    icon: Car,
    cardBgClass: "bg-[#F5F3FF]/90 border-violet-100",
    iconWrapClass: "bg-[#EDE9FE]",
    iconClass: "text-[#8B5CF6]",
    arrowClass: "text-[#8B5CF6]",
  },
  {
    label: "Process Payroll",
    icon: Users,
    cardBgClass: "bg-[#ECFDF5]/90 border-emerald-100",
    iconWrapClass: "bg-[#D1FAE5]",
    iconClass: "text-[#10B981]",
    arrowClass: "text-[#10B981]",
  },
]

const MONTHS = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

export default function FinanceDashboardPreview() {
  return (
    <div
      className="w-full overflow-hidden rounded-[24px] border border-blue-200/80 bg-white shadow-[0_24px_60px_-18px_rgba(15,23,42,0.12)]"
      role="region"
      aria-label="Illustrative DriveOps Finance and Expenses dashboard preview"
    >
      {/* Mobile & Tablet compact navy header bar (< lg) */}
      <div className="flex items-center justify-between bg-[#092D59] px-4 py-3 text-white lg:hidden">
        <div className="flex items-center gap-2.5">
          <img
            src="/logo/driveops-logo-white-edited.png"
            alt="DriveOps"
            className="h-6 w-6 object-contain"
            width={24}
            height={24}
            loading="lazy"
            decoding="async"
          />
          <span className="font-manrope text-[15px] font-bold tracking-tight text-white">
            DriveOps
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-2.5 py-1 text-[11px] font-semibold text-white">
          <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
          Finance
        </span>
      </div>

      <div className="flex min-w-0">
        {/* Desktop Sidebar (lg+) */}
        <aside
          className="relative hidden w-[156px] shrink-0 flex-col justify-between overflow-hidden bg-[#092D59] px-3 py-5 text-white lg:flex xl:w-[172px]"
          aria-label="Dashboard navigation preview"
        >
          <div>
            {/* Brand Logo */}
            <div className="mb-6 flex items-center gap-2.5 px-2">
              <img
                src="/logo/driveops-logo-white-edited.png"
                alt="DriveOps"
                className="h-7 w-7 shrink-0 object-contain"
                width={28}
                height={28}
                loading="lazy"
                decoding="async"
              />
              <span className="font-manrope text-[16px] font-bold tracking-tight text-white">
                DriveOps
              </span>
            </div>

            {/* Navigation Items */}
            <nav className="space-y-1">
              {SIDEBAR_ITEMS.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.label}
                    className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-[12px] font-medium transition-colors ${
                      item.active
                        ? "bg-gradient-to-r from-[#2563EB] to-[#3B82F6] font-semibold text-white shadow-[0_6px_16px_-4px_rgba(37,99,235,0.55)]"
                        : "text-slate-300/85"
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        item.active ? "text-white" : "text-slate-300/80"
                      }`}
                      aria-hidden="true"
                    />
                    <span className="truncate">{item.label}</span>
                  </div>
                )
              })}
            </nav>
          </div>

          {/* Subtle bottom silhouette matching reference */}
          <div
            className="pointer-events-none mt-6 h-12 rounded-xl bg-gradient-to-t from-[#0D3B73]/70 to-transparent opacity-60"
            aria-hidden="true"
          />
        </aside>

        {/* Main Dashboard Workspace */}
        <div className="min-w-0 flex-1 bg-[#F8FAFC]/80 p-3.5 sm:p-4 xl:p-5">
          {/* B. Dashboard Header */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-manrope text-[17px] font-bold tracking-tight text-[#0F172A] sm:text-[19px]">
                  Finance &amp; Expenses
                </h3>
                <span className="rounded-full border border-slate-200 bg-white px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  Sample Data
                </span>
              </div>
              <p className="mt-0.5 text-[11px] text-[#475569] sm:text-[12px]">
                Track and manage your fleet expenses in one place.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#0F172A] shadow-xs">
                <Calendar className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                <span>This Month</span>
                <ChevronDown className="h-3 w-3 text-slate-400" aria-hidden="true" />
              </div>

              <div className="relative flex h-8 w-8 items-center justify-center rounded-full border border-slate-200/90 bg-white text-slate-600 shadow-xs">
                <Bell className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white">
                  1
                </span>
              </div>

              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#DBEAFE] text-[11px] font-bold text-[#2563EB]">
                AJ
              </div>
            </div>
          </div>

          {/* C. Four KPI Cards */}
          <div className="mt-3.5 grid grid-cols-2 gap-2.5 lg:grid-cols-4 xl:gap-3">
            {KPI_CARDS.map((card) => {
              const Icon = card.icon
              const trendClass =
                card.trendType === "up"
                  ? "bg-emerald-50 text-emerald-700"
                  : card.trendType === "warn"
                    ? "bg-rose-50 text-rose-600"
                    : "bg-slate-100 text-slate-600"

              return (
                <div
                  key={card.label}
                  className="min-w-0 rounded-2xl border border-slate-200/75 bg-white p-2.5 shadow-[0_4px_14px_-6px_rgba(15,23,42,0.06)] xl:p-3"
                >
                  <div className="flex items-start gap-2">
                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl xl:h-8 xl:w-8 ${card.iconWrapClass}`}
                    >
                      <Icon className={`h-3.5 w-3.5 xl:h-4 xl:w-4 ${card.iconClass}`} aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[10px] font-medium text-[#475569] xl:text-[10.5px]">
                        {card.label}
                      </p>
                      <p className="font-manrope mt-0.5 truncate text-[13.5px] font-bold tracking-tight text-[#0F172A] xl:text-[15.5px]">
                        {card.amount}
                      </p>
                    </div>
                  </div>

                  <div className="mt-2 flex items-center justify-between gap-1">
                    <span
                      className={`inline-flex items-center rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${trendClass}`}
                    >
                      {card.trend}
                    </span>
                    <svg
                      viewBox="0 0 48 18"
                      className="h-4 w-10 shrink-0"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d={card.sparklinePath}
                        stroke={card.sparklineStroke}
                        strokeWidth="1.75"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </div>
              )
            })}
          </div>

          {/* D & E. Expense Trend Chart + Expense Breakdown */}
          <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,58fr)_minmax(0,42fr)]">
            {/* D. Expense Trend */}
            <div className="rounded-2xl border border-slate-200/75 bg-white p-3.5 shadow-[0_4px_14px_-6px_rgba(15,23,42,0.06)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-manrope text-[13.5px] font-bold text-[#0F172A]">
                  Expense Trend
                </h4>
                <div className="flex flex-wrap items-center gap-2.5">
                  {TREND_SERIES.map((series) => (
                    <span
                      key={series.label}
                      className="inline-flex items-center gap-1 text-[10px] font-medium text-[#475569]"
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: series.color }}
                      />
                      {series.label}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative mt-3">
                {/* Peak callout pill */}
                <div className="mb-1 flex justify-end pr-1">
                  <span className="rounded-full bg-[#2563EB] px-2.5 py-0.5 text-[10px] font-bold text-white shadow-[0_4px_10px_rgba(37,99,235,0.35)]">
                    ₹1,72,460
                  </span>
                </div>

                <svg
                  viewBox="0 0 360 132"
                  className="h-[132px] w-full overflow-visible"
                  role="img"
                  aria-label="Illustrative monthly expense trend from July to December"
                >
                  <defs>
                    <linearGradient id="fuelAreaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2563EB" stopOpacity="0.18" />
                      <stop offset="100%" stopColor="#2563EB" stopOpacity="0.01" />
                    </linearGradient>
                    <linearGradient id="othersAreaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10B981" stopOpacity="0.14" />
                      <stop offset="100%" stopColor="#10B981" stopOpacity="0.01" />
                    </linearGradient>
                  </defs>

                  {/* Horizontal gridlines + Y-axis labels */}
                  {[
                    { y: 12, label: "2.0L" },
                    { y: 38, label: "1.5L" },
                    { y: 64, label: "1.0L" },
                    { y: 90, label: "50K" },
                    { y: 114, label: "0" },
                  ].map((row) => (
                    <g key={row.label}>
                      <text
                        x="2"
                        y={row.y + 3}
                        fill="#64748B"
                        fontSize="9"
                        fontFamily="Inter, sans-serif"
                      >
                        {row.label}
                      </text>
                      <line
                        x1="28"
                        y1={row.y}
                        x2="352"
                        y2={row.y}
                        stroke="#E2E8F0"
                        strokeWidth="1"
                        strokeDasharray={row.label === "0" ? undefined : "2 2"}
                      />
                    </g>
                  ))}

                  {/* Fuel Area */}
                  <path
                    d="M36 74 C 66 72, 82 54, 102 56 C 128 58, 146 66, 166 62 C 190 56, 208 42, 230 44 C 254 46, 272 54, 292 50 C 314 46, 330 34, 348 30 L 348 114 L 36 114 Z"
                    fill="url(#fuelAreaGrad)"
                  />

                  {/* Others Area */}
                  <path
                    d="M36 92 C 66 90, 82 78, 102 80 C 128 82, 146 88, 166 86 C 190 82, 208 74, 230 76 C 254 78, 272 86, 292 84 C 314 80, 330 68, 348 64 L 348 114 L 36 114 Z"
                    fill="url(#othersAreaGrad)"
                  />

                  {/* Fuel line (#2563EB) */}
                  <path
                    d="M36 74 C 66 72, 82 54, 102 56 C 128 58, 146 66, 166 62 C 190 56, 208 42, 230 44 C 254 46, 272 54, 292 50 C 314 46, 330 34, 348 30"
                    fill="none"
                    stroke="#2563EB"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />

                  {/* Others line (#10B981) */}
                  <path
                    d="M36 92 C 66 90, 82 78, 102 80 C 128 82, 146 88, 166 86 C 190 82, 208 74, 230 76 C 254 78, 272 86, 292 84 C 314 80, 330 68, 348 64"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />

                  {/* Maintenance line (#F59E0B) */}
                  <path
                    d="M36 96 C 66 94, 82 86, 102 88 C 128 90, 146 95, 166 92 C 190 89, 208 82, 230 85 C 254 88, 272 93, 292 91 C 314 88, 330 80, 348 77"
                    fill="none"
                    stroke="#F59E0B"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />

                  {/* Payroll line (#8B5CF6) */}
                  <path
                    d="M36 102 C 66 101, 82 95, 102 96 C 128 98, 146 102, 166 100 C 190 97, 208 92, 230 94 C 254 96, 272 100, 292 99 C 314 96, 330 90, 348 88"
                    fill="none"
                    stroke="#8B5CF6"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />

                  {/* Highlight dots at Dec */}
                  <circle cx="348" cy="30" r="3.5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.5" />
                  <circle cx="348" cy="64" r="3" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.2" />
                  <circle cx="348" cy="88" r="3" fill="#8B5CF6" stroke="#FFFFFF" strokeWidth="1.2" />

                  {/* X-axis month labels */}
                  {MONTHS.map((month, idx) => (
                    <text
                      key={month}
                      x={36 + idx * 62}
                      y="128"
                      textAnchor="middle"
                      fill="#64748B"
                      fontSize="9.5"
                      fontFamily="Inter, sans-serif"
                    >
                      {month}
                    </text>
                  ))}
                </svg>
              </div>
            </div>

            {/* E. Expense Breakdown Donut */}
            <div className="rounded-2xl border border-slate-200/75 bg-white p-3.5 shadow-[0_4px_14px_-6px_rgba(15,23,42,0.06)]">
              <h4 className="font-manrope text-[13.5px] font-bold text-[#0F172A]">
                Expense Breakdown
              </h4>

              <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5 sm:flex-nowrap sm:justify-between">
                {/* Donut SVG: circumference = 2 * pi * 42 ≈ 263.89 */}
                <div className="relative flex h-[96px] w-[96px] shrink-0 items-center justify-center xl:h-[112px] xl:w-[112px]">
                  <svg
                    viewBox="0 0 110 110"
                    className="h-full w-full -rotate-90"
                    role="img"
                    aria-label="Expense breakdown donut chart showing Fuel 42%, Maintenance 16%, Payroll 26%, Others 16%"
                  >
                    {/* Fuel 42% => 110.8 */}
                    <circle
                      cx="55"
                      cy="55"
                      r="42"
                      fill="transparent"
                      stroke="#2563EB"
                      strokeWidth="14"
                      strokeDasharray="110.8 263.9"
                      strokeDashoffset="0"
                    />
                    {/* Maintenance 16% => 42.2 */}
                    <circle
                      cx="55"
                      cy="55"
                      r="42"
                      fill="transparent"
                      stroke="#F59E0B"
                      strokeWidth="14"
                      strokeDasharray="42.2 263.9"
                      strokeDashoffset="-110.8"
                    />
                    {/* Payroll 26% => 68.6 */}
                    <circle
                      cx="55"
                      cy="55"
                      r="42"
                      fill="transparent"
                      stroke="#8B5CF6"
                      strokeWidth="14"
                      strokeDasharray="68.6 263.9"
                      strokeDashoffset="-153.0"
                    />
                    {/* Others 16% => 42.3 */}
                    <circle
                      cx="55"
                      cy="55"
                      r="42"
                      fill="transparent"
                      stroke="#10B981"
                      strokeWidth="14"
                      strokeDasharray="42.3 263.9"
                      strokeDashoffset="-221.6"
                    />
                  </svg>
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="font-manrope text-[11.5px] font-bold leading-tight text-[#0F172A] xl:text-[13px]">
                      ₹4,68,460
                    </span>
                    <span className="text-[8.5px] font-medium text-[#64748B] xl:text-[9px]">
                      Total Expenses
                    </span>
                  </div>
                </div>

                {/* Legend */}
                <div className="min-w-0 flex-1 space-y-2">
                  {BREAKDOWN_ITEMS.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between gap-2 text-[11px]"
                    >
                      <span className="inline-flex items-center gap-1.5 text-[#475569]">
                        <span
                          className="h-2 w-2 shrink-0 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        {item.label}
                      </span>
                      <span className="font-semibold text-[#0F172A]">
                        {item.percent}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* F & G. Recent Transactions + Quick Actions */}
          <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,50fr)_minmax(0,50fr)]">
            {/* F. Recent Transactions */}
            <div className="rounded-2xl border border-slate-200/75 bg-white p-3.5 shadow-[0_4px_14px_-6px_rgba(15,23,42,0.06)]">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-manrope text-[13.5px] font-bold text-[#0F172A]">
                  Recent Transactions
                </h4>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2563EB]">
                  View All
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </div>

              <div className="mt-2.5 divide-y divide-slate-100">
                {RECENT_TRANSACTIONS.map((tx) => {
                  const Icon = tx.icon
                  return (
                    <div
                      key={tx.title}
                      className="flex items-center justify-between gap-2 py-2 first:pt-0.5 last:pb-0.5"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${tx.iconWrapClass}`}
                        >
                          <Icon className={`h-3.5 w-3.5 ${tx.iconClass}`} aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-[11.5px] font-semibold text-[#0F172A]">
                            {tx.title}
                          </p>
                          <p className="truncate text-[10px] text-[#64748B]">
                            {tx.reference}
                          </p>
                        </div>
                      </div>

                      <span className="hidden shrink-0 text-[10.5px] text-[#64748B] sm:inline">
                        {tx.date}
                      </span>

                      <span className="font-manrope shrink-0 text-[12px] font-bold text-[#0F172A]">
                        {tx.amount}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* G. Quick Actions (Visual Preview) */}
            <div className="rounded-2xl border border-slate-200/75 bg-white p-2.5 shadow-[0_4px_14px_-6px_rgba(15,23,42,0.06)] xl:p-3">
              <div className="grid h-full grid-cols-2 gap-1.5 sm:grid-cols-4 md:grid-cols-2 xl:grid-cols-4 xl:gap-2">
                {QUICK_ACTIONS.map((action) => {
                  const Icon = action.icon
                  return (
                    <div
                      key={action.label}
                      className={`flex min-w-0 flex-col items-center justify-between rounded-xl border p-2 text-center xl:p-2.5 ${action.cardBgClass}`}
                    >
                      <div
                        className={`flex h-7 w-7 items-center justify-center rounded-lg xl:h-8 xl:w-8 ${action.iconWrapClass}`}
                      >
                        <Icon className={`h-3.5 w-3.5 xl:h-4 xl:w-4 ${action.iconClass}`} aria-hidden="true" />
                      </div>
                      <span className="mt-1.5 text-[10px] font-semibold leading-tight text-[#0F172A] xl:text-[10.5px]">
                        {action.label}
                      </span>
                      <ArrowRight
                        className={`mt-1 h-3 w-3 xl:h-3.5 xl:w-3.5 ${action.arrowClass}`}
                        aria-hidden="true"
                      />
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
