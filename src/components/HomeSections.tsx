import FeedTabs from '@/components/FeedTabs'
import type { FeedPhoto } from '@/components/PhotoFeed'

export default function HomeSections({ photos }: { photos: FeedPhoto[] }) {
  return (
    <div className="mx-auto mt-4 max-w-6xl">
      <section id="feed" className="scroll-mt-24 pt-10">
        <FeedTabs photos={photos} />
      </section>
    </div>
  )
}