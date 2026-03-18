export type ActivityType =
  | "project"
  | "achievement"
  | "event"
  | "announcement"

export type Activity = {
  id: string
  type: ActivityType
  author: string
  university: string
  content: string
  timestamp: string
}