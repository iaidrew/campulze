"use client"

import { useEffect, useState } from "react"
import { getLeaderboard } from "@/lib/api/get-leaderboard"
import LeaderboardCard from "@/components/rankings/leaderboard-card"

export default function RankingsPage() {

  const [scholars, setScholars] = useState<any[]>([])

  async function loadLeaderboard() {

    const data = await getLeaderboard()

    setScholars(data)

  }

  useEffect(() => {
    loadLeaderboard()
  }, [])

  return (

    <main className="p-6 max-w-3xl mx-auto space-y-4">

      <h1 className="text-2xl font-bold">
        Global Scholar Leaderboard
      </h1>

      {scholars.map((scholar, index) => (

        <LeaderboardCard
          key={scholar.id}
          scholar={scholar}
          rank={index + 1}
        />

      ))}

    </main>

  )
}