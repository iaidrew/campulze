"use client"

import { useEffect, useState } from "react"
import { getTrendingPosts } from "@/lib/api/get-trending-posts"
import FeedCard from "@/components/feed/feed-card"

export default function FeedPage() {

  const [posts, setPosts] = useState<any[]>([])

  async function loadFeed() {
    const data = await getTrendingPosts()
    setPosts(data)
  }

  useEffect(() => {
    loadFeed()
  }, [])

  return (
    <div className="max-w-xl mx-auto space-y-6">

      <h1 className="text-2xl font-bold">
        Trending Scholar Feed
      </h1>

      {posts.map((post) => (

        <FeedCard
          key={post.id}
          post={{
            id: post.id,
            author: "Scholar",
            university: "University",
            content: post.content,
            image_url: post.image_url
          }}
        />

      ))}

    </div>
  )
}