import ScholarCard from "./scholar-card"

export default function Leaderboard() {
  return (
    <div className="space-y-4">

      <h2 className="text-xl font-semibold">
        Top Scholars
      </h2>

      <ScholarCard />
      <ScholarCard />
      <ScholarCard />
      <ScholarCard />

    </div>
  )
}