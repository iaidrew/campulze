import "@/app/globals.css"

import Sidebar from "@/components/navigation/sidebar"
import TopNavbar from "@/components/navigation/top-navbar"
import BottomNav from "@/components/navigation/bottom-nav"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {

  return (
    <html lang="en">
      <body className="bg-[#0B0F19] text-white">

        {/* Top Navbar */}
        <TopNavbar />

        {/* Main App Layout */}
        <div className="max-w-7xl mx-auto flex">

          {/* Sidebar */}
          <aside className="hidden md:block w-64 border-r border-gray-800 min-h-screen p-4">
            <Sidebar />
          </aside>

          {/* Main Feed */}
          <main className="flex-1 px-6 py-8">
            {children}
          </main>

          {/* Right Panel */}
          <aside className="hidden lg:block w-72 border-l border-gray-800 p-6">

            <h3 className="text-sm text-gray-400 mb-4">
              Trending Opportunities
            </h3>

            <div className="space-y-3">

              <div className="bg-[#111827] p-4 rounded-lg border border-gray-800">
                Global AI Hackathon
              </div>

              <div className="bg-[#111827] p-4 rounded-lg border border-gray-800">
                Google Dev Challenge
              </div>

            </div>

          </aside>

        </div>

        {/* Mobile Bottom Navigation */}
        <BottomNav />

      </body>
    </html>
  )
}