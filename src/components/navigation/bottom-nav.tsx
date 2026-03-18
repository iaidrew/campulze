"use client"

import Link from "next/link"
import { Home, Compass, PlusSquare, User, Building2 } from "lucide-react"

export default function BottomNav() {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#111827] border-t border-gray-800 flex justify-around py-3">

      <Link href="/feed">
        <Home size={22} />
      </Link>

      <Link href="/discover">
        <Compass size={22} />
      </Link>

      <Link href="/create">
        <PlusSquare size={22} />
      </Link>

      <Link href="/profile">
        <User size={22} />
      </Link>

      <Link href="/university">
        <Building2 size={22} />
      </Link>

    </div>
  )
}