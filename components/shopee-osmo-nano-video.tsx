import { withBasePath } from '@/lib/base-path'

export function ShopeeOsmoNanoVideo() {
  return (
    <video
      aria-label="Shopee 12.12 – DJI Osmo Nano"
      src={withBasePath('/images/skills/design-2d/shopee-1212-osmo-nano.mp4')}
      poster={withBasePath('/images/skills/design-2d/shopee-1212-osmo-nano-poster.jpg')}
      width={720}
      height={1280}
      controls
      playsInline
      preload="metadata"
      className="mx-auto block aspect-[9/16] h-auto w-full max-w-xs rounded-xl border border-border bg-black sm:mx-0"
    />
  )
}
