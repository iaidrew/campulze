"use client"

import { useEffect, useState } from "react"
import { getOpportunities } from "@/lib/api/get-opportunities"
import OpportunityCard from "@/components/discover/opportunity-card"

export default function DiscoverPage() {

  const [opportunities, setOpportunities] = useState<any[]>([])

  async function loadOpportunities() {

    const data = await getOpportunities()

    setOpportunities(data)

  }

  useEffect(() => {
    loadOpportunities()
  }, [])

  return (

    <main className="p-6 max-w-3xl mx-auto space-y-4">

      <h1 className="text-xl font-bold">
        Discover Opportunities
      </h1>

      {opportunities.map((opportunity) => (

        <OpportunityCard
          key={opportunity.id}
          opportunity={opportunity}
        />

      ))}

    </main>

  )
}