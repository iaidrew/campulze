import ActivityCard from "@/components/feed/acctivity-card"
import { getFeedActivities } from "@/lib/feed/feed-service"

export default function FeedPage() {
  const activities = getFeedActivities()

  return (
    <main className="p-6 space-y-6 max-w-3xl mx-auto">

      <h1 className="text-2xl font-bold">
        Campus Feed
      </h1>

      {activities.map((activity) => (
        <ActivityCard key={activity.id} activity={activity} />
      ))}

    </main>
  )
}