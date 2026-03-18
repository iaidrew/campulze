export default function ConversationList() {
  const conversations = [
    { id: 1, name: "Sarah Chen", lastMessage: "Let's build the AI model." },
    { id: 2, name: "David Kim", lastMessage: "Hackathon team ready?" },
    { id: 3, name: "MIT Robotics Club", lastMessage: "Meeting tomorrow." }
  ]

  return (
    <div className="space-y-2">

      {conversations.map((c) => (
        <div
          key={c.id}
          className="p-3 rounded-lg bg-[#111827] border border-gray-800 cursor-pointer hover:bg-[#1a1f2e]"
        >
          <p className="font-semibold">{c.name}</p>
          <p className="text-xs text-gray-400">{c.lastMessage}</p>
        </div>
      ))}

    </div>
  )
}