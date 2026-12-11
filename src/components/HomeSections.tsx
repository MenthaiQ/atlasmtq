import FeedTabs from '@/components/FeedTabs'

export default function HomeSections() {
  return (
    <div className="mx-auto mt-4 max-w-6xl">
      <section id="feed" className="scroll-mt-24 pt-10">
        <FeedTabs />
      </section>
    </div>
  )
}