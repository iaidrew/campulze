"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth/auth-context"

export default function SignupPage() {

  const { login } = useAuth()
  const router = useRouter()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")

  const handleSignup = () => {
    login({ name, email })
    router.push("/feed")
  }

  return (
    <main className="p-6 max-w-md mx-auto space-y-4">

      <h1 className="text-2xl font-bold">
        Create Account
      </h1>

      <input
        className="w-full p-3 bg-[#111827] border border-gray-800 rounded-lg"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="w-full p-3 bg-[#111827] border border-gray-800 rounded-lg"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button
        onClick={handleSignup}
        className="bg-indigo-600 hover:bg-indigo-500 px-6 py-2 rounded-lg"
      >
        Sign Up
      </button>

    </main>
  )
}