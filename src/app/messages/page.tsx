import ConversationList from "@/components/messages/conversation-list"
import ChatWindow from "@/components/messages/chat-window"
import MessageInput from "@/components/messages/message-input"

export default function MessagesPage() {
  return (
    <main className="p-6 grid grid-cols-3 gap-6 h-[80vh]">

      <div className="col-span-1">
        <ConversationList />
      </div>

      <div className="col-span-2 flex flex-col border border-gray-800 rounded-xl">

        <ChatWindow />

        <MessageInput />

      </div>

    </main>
  )
}