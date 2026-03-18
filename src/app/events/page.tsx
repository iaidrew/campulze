import EventCard from "@/components/events/event-card"

export default function EventsPage() {
  return (
    <main className="p-6 max-w-4xl mx-auto space-y-6">

      <h1 className="text-2xl font-bold">
        Events & Hackathons
      </h1>

      <div className="grid md:grid-cols-2 gap-6">

        <EventCard />
        <EventCard />
        <EventCard />
        <EventCard />

      </div>

    </main>
  )
}