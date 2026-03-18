"use client"

import { Heart, MessageCircle, Share } from "lucide-react"

export default function FeedCard({ post }: any) {

  return (
    <div className="bg-[#111827] border border-gray-800 rounded-xl p-5">

      {/* Author */}
      <div className="flex items-center gap-3 mb-3">

        <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center">
          {post.author?.charAt(0)}
        </div>

        <div>
          <p className="font-semibold">{post.author}</p>
          <p className="text-xs text-gray-400">{post.university}</p>
        </div>

      </div>

      {/* Content */}
      <p className="text-gray-200 mb-3">
        {post.content}
      </p>

      {/* Image */}
      {post.image_url && (
        <img
          src={post.image_url}
          className="rounded-lg mb-4"
        />
      )}

      {/* Actions */}
      <div className="flex gap-6 text-gray-400 text-sm">

        <button className="flex items-center gap-2 hover:text-white">
          <Heart size={16}/>
          Like
        </button>

        <button className="flex items-center gap-2 hover:text-white">
          <MessageCircle size={16}/>
          Comment
        </button>

        <button className="flex items-center gap-2 hover:text-white">
          <Share size={16}/>
          Share
        </button>

      </div>

    </div>
  )
}