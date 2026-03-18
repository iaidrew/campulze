"use client"

import Link from "next/link"
import { Home, Compass, PlusSquare, User, Building2 } from "lucide-react"

export default function Sidebar() {
  return (
    <aside className="h-screen p-6 flex flex-col justify-between">

      {/* Logo */}
      <div>
        <h1 className="text-2xl font-bold mb-10">
          Campulze
        </h1>

        {/* Navigation */}
        <nav className="space-y-6 text-gray-300">

          <Link
            href="/feed"
            className="flex items-center gap-3 hover:text-white transition"
          >
            <Home size={20} />
            <span>Feed</span>
          </Link>

          <Link
            href="/discover"
            className="flex items-center gap-3 hover:text-white transition"
          >
            <Compass size={20} />
            <span>Discover</span>
          </Link>

          <Link
            href="/create"
            className="flex items-center gap-3 hover:text-white transition"
          >
            <PlusSquare size={20} />
            <span>Create</span>
          </Link>

          <Link
            href="/profile"
            className="flex items-center gap-3 hover:text-white transition"
          >
            <User size={20} />
            <span>Profile</span>
          </Link>

          <Link
            href="/university"
            className="flex items-center gap-3 hover:text-white transition"
          >
            <Building2 size={20} />
            <span>Universities</span>
          </Link>

        </nav>
      </div>

      {/* Bottom Section */}
      <div className="text-sm text-gray-500">
        © 2026 Campulze
      </div>

      <Link href="/rankings">
      Rankings
      </Link>

    </aside>
  )
}