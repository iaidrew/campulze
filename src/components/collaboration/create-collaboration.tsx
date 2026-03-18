"use client"

import { useState } from "react"

export default function CreateCollaboration() {

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")

  const handleCreate = () => {
    alert("Collaboration request created")
  }

  return (
    <div className="bg-[#111827] border border-gray-800 rounded-xl p-4 space-y-4">

      <h2 className="text-lg font-semibold">
        Create Collaboration
      </h2>

      <input
        className="w-full p-3 bg-[#0B0F19] border border-gray-800 rounded-lg"
        placeholder="Project Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="w-full p-3 bg-[#0B0F19] border border-gray-800 rounded-lg h-24"
        placeholder="Describe your project"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button
        onClick={handleCreate}
        className="bg-indigo-600 hover:bg-indigo-500 px-6 py-2 rounded-lg"
      >
        Create Request
      </button>

    </div>
  )
}