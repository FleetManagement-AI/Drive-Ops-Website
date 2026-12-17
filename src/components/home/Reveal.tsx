import { motion, useReducedMotion } from "framer-motion"
import type { ReactNode } from "react"

export default function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  )
}

export function BrowserFrame({
  children,
  label,
}: {
  children: ReactNode
  label: string
}) {
  return (
    <div className="overflow-hidden rounded-[16px] border border-slate-200 bg-white shadow-[0_18px_50px_rgba(16,42,86,0.12)]">
      <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        <span className="ml-2 truncate text-[11px] font-medium text-slate-400">{label}</span>
      </div>
      {children}
    </div>
  )
}

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-[210px] overflow-hidden rounded-[28px] border-[8px] border-slate-900 bg-slate-900 shadow-[0_18px_40px_rgba(16,42,86,0.2)] sm:w-[230px]">
      <div className="overflow-hidden rounded-[20px] bg-white">{children}</div>
    </div>
  )
}

export function DriverRosterArt() {
  return (
    <svg viewBox="0 0 160 120" className="h-16 w-full" aria-hidden="true">
      <rect x="8" y="16" width="144" height="88" rx="16" fill="#EFF6FF" />
      <circle cx="48" cy="56" r="18" fill="#2563EB" />
      <circle cx="48" cy="50" r="8" fill="#fff" />
      <path d="M32 74c4-10 28-10 32 0v6H32z" fill="#fff" />
      <rect x="78" y="40" width="56" height="8" rx="4" fill="#93C5FD" />
      <rect x="78" y="56" width="40" height="6" rx="3" fill="#BFDBFE" />
      <rect x="78" y="70" width="48" height="6" rx="3" fill="#BFDBFE" />
    </svg>
  )
}

export function GoodsTruckArt() {
  return (
    <svg viewBox="0 0 220 140" className="h-28 w-full" aria-hidden="true">
      <rect x="18" y="42" width="110" height="52" rx="10" fill="#2563EB" />
      <rect x="128" y="58" width="52" height="36" rx="8" fill="#1D4ED8" />
      <rect x="148" y="66" width="22" height="14" rx="3" fill="#EFF6FF" />
      <circle cx="52" cy="98" r="12" fill="#102A56" />
      <circle cx="52" cy="98" r="5" fill="#fff" />
      <circle cx="156" cy="98" r="12" fill="#102A56" />
      <circle cx="156" cy="98" r="5" fill="#fff" />
    </svg>
  )
}
