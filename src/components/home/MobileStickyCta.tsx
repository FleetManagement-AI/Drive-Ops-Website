import { siteConfig } from "@/config/site"

export default function MobileStickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden [[data-mobile-nav=open]_&]:hidden">
      <a
        href={siteConfig.signupUrl}
        className="mr-16 flex min-h-12 items-center justify-center rounded-[16px] bg-blue-600 text-sm font-semibold text-white"
      >
        Get Started Free
      </a>
    </div>
  )
}
