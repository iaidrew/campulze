"use client"

import { useState } from "react"

export default function MessageInput() {

  const [message, setMessage] = useState("")

  const handleSend = () => {
    if (!message) return
    setMessage("")
  }

  return (
    <div className="flex gap-2 p-3 border-t border-gray-800">

      <input
        className="flex-1 bg-[#111827] border border-gray-800 rounded-lg p-2 text-sm"
        placeholder="Type a message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button
        onClick={handleSend}
        className="bg-indigo-600 px-4 rounded-lg"
      >
        Send
      </button>

    </div>
  )
}