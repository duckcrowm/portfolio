import { DreamBeforeAfterVideo } from '@/components/dream-before-after-video'
import { ShopeeOsmoNanoVideo } from '@/components/shopee-osmo-nano-video'
import { withBasePath } from '@/lib/base-path'

// Danh sách video dùng chung cho trang Reels và trang Thiết kế ảnh 2d & video.
export function ReelsVideos() {
  return (
    <div className="flex flex-wrap gap-6">
      <ShopeeOsmoNanoVideo />
      <DreamBeforeAfterVideo />
      <video
        aria-label="Tiếp Lửa AIC 2026"
        src={withBasePath('/images/projects/aic-2026/social/reels.mp4')}
        poster={withBasePath('/images/projects/aic-2026/social/reels-poster.jpg')}
        width={720}
        height={1280}
        controls
        playsInline
        preload="metadata"
        className="mx-auto block aspect-[9/16] h-auto w-full max-w-xs rounded-xl border border-border bg-black sm:mx-0"
      />
    </div>
  )
}
