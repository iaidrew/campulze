"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabase/client"
import FileUpload from "@/components/ui/file-upload"
import { useAuth } from "@/hooks/use-auth"

export default function CreatePage() {

  const { user, loading } = useAuth(true)

  const [content, setContent] = useState("")
  const [image, setImage] = useState("")
  const [saving, setSaving] = useState(false)

  if (loading) {
    return <p className="p-6">Loading...</p>
  }

  async function handleSubmit(e: React.FormEvent) {

    e.preventDefault()

    if (!user) return

    setSaving(true)

    const { error } = await supabase
      .from("posts")
      .insert([
        {
          content,
          image_url: image,
          user_id: user.id
        }
      ])

    setSaving(false)

    if (error) {
      alert(error.message)
      return
    }

    setContent("")
    setImage("")
    alert("Post published!")
  }

  return (
    <main className="p-6 space-y-6 max-w-3xl mx-auto">

      <h1 className="text-2xl font-bold">
        Create Post
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">

        <textarea
          placeholder="Share a project, achievement, or opportunity..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full bg-[#111827] border border-gray-800 rounded-lg p-3 h-32"
        />

        <FileUpload
          folder="projects"
          onUpload={(url) => setImage(url)}
        />

        {image && (
          <img
            src={image}
            className="rounded-lg w-full max-w-md"
          />
        )}

        <button
          type="submit"
          disabled={saving}
          className="px-5 py-2 bg-indigo-600 rounded-lg"
        >
          {saving ? "Publishing..." : "Publish Post"}
        </button>

      </form>

    </main>
  )
}