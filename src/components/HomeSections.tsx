import FeedTabs from '@/components/FeedTabs'
import type { FeedPhoto } from '@/components/PhotoFeed'

export default function HomeSections({
  photos,
  currentUser = null,
}: {
  photos: FeedPhoto[]
  currentUser?: string | null
}) {
  return (
    <div className="mx-auto mt-4 max-w-6xl">
      <section id="feed" className="scroll-mt-24 pt-10">
        <FeedTabs photos={photos} currentUser={currentUser} />
      </section>
    </div>
  )
}