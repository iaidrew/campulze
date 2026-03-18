"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabase/client"
import CommentSection from "./comment-section"
import Link from "next/link"
import { motion } from "framer-motion"

<motion.div
  initial={{ opacity: 0, y: 10 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.3 }}
></motion.div>

type PostProps = {
  post: {
    id: string
    author: string
    university: string
    content: string
    image_url?: string
  }
}

export default function FeedCard({ post }: PostProps) {

  const [likes, setLikes] = useState(0)
  const [showComments, setShowComments] = useState(false)

  async function handleLike() {

    const { error } = await supabase
      .from("likes")
      .insert({
        post_id: post.id
      })

    if (error) {
      console.error(error)
      return
    }

    await supabase.rpc("increment_post_likes", {
      post_id: post.id
    })

    setLikes(likes + 1)
  }

  return (
    <div className="bg-[#111827] border border-gray-800 rounded-xl p-4 space-y-3">

      <div className="text-sm text-gray-400">

        <Link href={`/scholar/${post.id}`}>
          {post.author}
        </Link>

        {" • "} {post.university}

      </div>

      <p className="text-white">
        {post.content}
      </p>

      {post.image_url && (
        <img
          src={post.image_url}
          className="rounded-lg mt-3"
        />
      )}

      <div className="flex gap-4 text-sm text-gray-400">

        <button onClick={handleLike}>
          👍 Like ({likes})
        </button>

        <button onClick={() => setShowComments(!showComments)}>
          💬 Comment
        </button>

        <button>
          🔗 Share
        </button>

      </div>

      {showComments && (
        <CommentSection postId={post.id} />
      )}

    </div>
  )
}