"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabase/client"
import { createProfile } from "@/lib/api/create-profile"

export default function LoginPage() {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  async function handleSignUp() {

    const { data, error } = await supabase.auth.signUp({
      email,
      password
    })

    if (error) {
      alert(error.message)
      return
    }

    if (data.user) {
      await createProfile(data.user.id, email)
    }

    alert("Account created!")
  }

  async function handleSignIn() {

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (error) {
      alert(error.message)
      return
    }

    alert("Logged in!")
  }

  return (
    <main className="p-6 max-w-md mx-auto space-y-4">

      <h1 className="text-2xl font-bold">
        Scholar Login
      </h1>

      <input
        type="email"
        placeholder="University email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full border p-2 rounded"
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full border p-2 rounded"
      />

      <div className="flex gap-3">

        <button
          onClick={handleSignUp}
          className="bg-indigo-600 text-white px-4 py-2 rounded"
        >
          Sign Up
        </button>

        <button
          onClick={handleSignIn}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Sign In
        </button>

      </div>

    </main>
  )
}