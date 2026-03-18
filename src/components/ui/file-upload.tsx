"use client"

import { useState } from "react"
import { uploadMedia } from "@/lib/api/upload-media"

export default function FileUpload({
  folder,
  onUpload,
}: {
  folder: string
  onUpload: (url: string) => void
}) {

  const [loading, setLoading] = useState(false)

  async function handleUpload(
    e: React.ChangeEvent<HTMLInputElement>
  ) {

    const file = e.target.files?.[0]

    if (!file) return

    setLoading(true)

    const url = await uploadMedia(file, folder)

    if (url) {
      onUpload(url)
    }

    setLoading(false)
  }

  return (
    <div className="space-y-2">

      <input
        type="file"
        onChange={handleUpload}
        className="text-sm"
      />

      {loading && (
        <p className="text-xs text-gray-400">
          Uploading...
        </p>
      )}

    </div>
  )
}