"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase/client"

type Props = {
  postId: string
}

type Comment = {
  id: string
  content: string
}

export default function CommentSection({ postId }: Props) {

  const [comments, setComments] = useState<Comment[]>([])
  const [text, setText] = useState("")

  async function loadComments() {

    const { data, error } = await supabase
      .from("comments")
      .select("*")
      .eq("post_id", postId)
      .order("created_at", { ascending: true })

    if (error) {
      console.error(error)
      return
    }

    setComments(data || [])
  }

  async function addComment() {

    if (!text) return

    const { error } = await supabase
      .from("comments")
      .insert({
        post_id: postId,
        content: text
      })

    if (error) {
      console.error(error)
      return
    }

    setText("")
    loadComments()
  }

  useEffect(() => {
    loadComments()
  }, [])

  return (
    <div className="space-y-3">

      {/* Existing Comments */}

      {comments.map((comment) => (
        <div
          key={comment.id}
          className="text-sm bg-[#1F2937] p-2 rounded"
        >
          {comment.content}
        </div>
      ))}

      {/* Add Comment */}

      <div className="flex gap-2">

        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a comment..."
          className="flex-1 bg-[#111827] border border-gray-700 rounded px-2 py-1 text-sm"
        />

        <button
          onClick={addComment}
          className="px-3 py-1 bg-indigo-600 rounded text-sm"
        >
          Post
        </button>

      </div>

    </div>
  )
}