const HERO_ILLUSTRATION_SRC = "/new/hero_illustration.png"

/**
 * Cohesive hero product illustration combining the DriveOps web dashboard,
 * Driver App smartphone, and foreground fleet vehicle lineup.
 */
export default function HeroProductScene() {
  return (
    <div className="relative mx-auto w-full max-w-full md:max-w-[740px] lg:max-w-none lg:w-[104%] lg:-mr-4 xl:w-[106%] xl:-mr-6">
      <img
        src={HERO_ILLUSTRATION_SRC}
        alt="DriveOps web dashboard, Driver App smartphone, and fleet lineup featuring sedan, tour bus, van, and goods truck"
        width={1666}
        height={944}
        fetchPriority="high"
        loading="eager"
        decoding="async"
        className="block h-auto w-full object-contain drop-shadow-[0_24px_40px_rgba(15,23,42,0.24)]"
        draggable={false}
      />
    </div>
  )
}
