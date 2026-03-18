import CreateCollaboration from "@/components/collaboration/create-collaboration"
import CollaborationList from "@/components/collaboration/collaboration-list"

export default function CollaborationPage() {
  return (
    <main className="p-6 space-y-6 max-w-3xl mx-auto">

      <h1 className="text-2xl font-bold">
        Collaboration Hub
      </h1>

      <CreateCollaboration />

      <CollaborationList />

    </main>
  )
}