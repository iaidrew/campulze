"use client"

import { Bell } from "lucide-react"
import SearchBar from "@/components/search/search-bar"

export default function TopNavbar() {
  return (
    <header className="w-full border-b border-gray-800 bg-[#0B0F19] sticky top-0 z-50">

      <div className="flex items-center justify-between px-4 py-3 gap-4">

        {/* Logo */}
        <h1 className="text-lg font-bold tracking-tight whitespace-nowrap">
          Campulze
        </h1>

        {/* Search */}
        <div className="flex-1 max-w-xl">
          <SearchBar />
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-4 text-gray-300">

          {/* Notification */}
          <div className="relative">

            <button className="hover:text-white transition">
              <Bell size={20} />
            </button>

            {/* Notification Badge */}
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1">
              3
            </span>

          </div>

        </div>

      </div>

    </header>
  )
}