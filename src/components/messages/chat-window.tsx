export default function ChatWindow() {
  const messages = [
    { id: 1, sender: "them", text: "Hey, are you joining the hackathon?" },
    { id: 2, sender: "me", text: "Yes, I'm working on an AI project." },
    { id: 3, sender: "them", text: "Great! Let's collaborate." }
  ]

  return (
    <div className="flex flex-col h-full">

      <div className="flex-1 space-y-3 overflow-y-auto p-4">

        {messages.map((m) => (
          <div
            key={m.id}
            className={`max-w-xs p-3 rounded-lg text-sm ${
              m.sender === "me"
                ? "bg-indigo-600 ml-auto"
                : "bg-[#111827] border border-gray-800"
            }`}
          >
            {m.text}
          </div>
        ))}

      </div>

    </div>
  )
}