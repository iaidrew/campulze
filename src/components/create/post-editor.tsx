"use client"

import { useState } from "react"

export default function PostEditor() {

  const [content, setContent] = useState("")

  return (
    <div className="bg-[#111827] border border-gray-800 rounded-xl p-4 space-y-4">

      <input
        type="text"
        placeholder="Title (optional)"
        className="w-full bg-[#0B0F19] border border-gray-800 rounded-lg p-3 text-sm"
      />

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Share your project, achievement, or opportunity..."
        className="w-full bg-[#0B0F19] border border-gray-800 rounded-lg p-3 text-sm h-32 resize-none"
      />

      <input
        type="text"
        placeholder="Image URL (optional)"
        className="w-full bg-[#0B0F19] border border-gray-800 rounded-lg p-3 text-sm"
      />

      <input
        type="text"
        placeholder="Tags (AI, Hackathon, Startup)"
        className="w-full bg-[#0B0F19] border border-gray-800 rounded-lg p-3 text-sm"
      />

      <button className="bg-indigo-600 hover:bg-indigo-500 px-6 py-2 rounded-lg text-sm">
        Publish
      </button>

    </div>
  )
}