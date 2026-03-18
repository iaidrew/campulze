"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { getUniversity } from "@/lib/api/get-university"

type University = {
  name: string
  location: string
  description: string
  students_count: number
  events_count: number
  rank: number
}

export default function UniversityPage() {

  const params = useParams()
  const slug = params?.slug as string

  const [university, setUniversity] = useState<University | null>(null)

  async function loadUniversity() {

    const data = await getUniversity(slug)

    setUniversity(data)

  }

  useEffect(() => {

    if (!slug) return

    loadUniversity()

  }, [slug])

  if (!university) {
    return <p className="p-6">Loading university...</p>
  }

  return (

    <main className="p-6 max-w-4xl mx-auto space-y-6">

      <h1 className="text-3xl font-bold">
        {university.name}
      </h1>

      <p className="text-gray-400">
        {university.location}
      </p>

      <p className="text-sm text-gray-300">
        {university.description}
      </p>

      <div className="grid grid-cols-2 gap-4 mt-6">

        <div className="bg-[#111827] border border-gray-800 p-4 rounded-lg">
          <p className="text-lg font-bold">
            {university.students_count}
          </p>
          <p className="text-sm text-gray-400">
            Students
          </p>
        </div>

        <div className="bg-[#111827] border border-gray-800 p-4 rounded-lg">
          <p className="text-lg font-bold">
            {university.events_count}
          </p>
          <p className="text-sm text-gray-400">
            Active Events
          </p>
        </div>

        <div className="bg-[#111827] border border-gray-800 p-4 rounded-lg">
          <p className="text-lg font-bold">
            #{university.rank}
          </p>
          <p className="text-sm text-gray-400">
            Global Rank
          </p>
        </div>

      </div>

    </main>

  )
}