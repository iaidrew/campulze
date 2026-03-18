import * as React from "react"

type AvatarProps = {
  children: React.ReactNode
  className?: string
}

export function Avatar({ children, className }: AvatarProps) {
  return (
    <div
      className={`flex h-10 w-10 items-center justify-center rounded-full bg-gray-700 text-white ${className}`}
    >
      {children}
    </div>
  )
}

type AvatarFallbackProps = {
  children: React.ReactNode
}

export function AvatarFallback({ children }: AvatarFallbackProps) {
  return <span className="text-sm font-medium">{children}</span>
}