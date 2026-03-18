"use client"

import { useState } from "react"

export default function PostTypeSelector() {
  const [type, setType] = useState("project")

  const types = [
    { id: "project", label: "Project" },
    { id: "achievement", label: "Achievement" },
    { id: "announcement", label: "Announcement" },
    { id: "event", label: "Event" }
  ]

  return (
    <div className="grid grid-cols-2 gap-4 mb-6">

      {types.map((t) => (
        <button
          key={t.id}
          onClick={() => setType(t.id)}
          className={`border border-gray-800 rounded-xl p-4 text-left transition
          ${type === t.id ? "bg-indigo-600 text-white" : "bg-[#111827] text-gray-300"}`}
        >
          <p className="font-semibold">{t.label}</p>
        </button>
      ))}

    </div>
  )
}