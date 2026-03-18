import { Activity } from "@/lib/types/activity"

export function getFeedActivities(): Activity[] {
  return [
    {
      id: "1",
      type: "project",
      author: "Aditya Kumar",
      university: "MIT",
      content: "Built an AI tutor that personalizes learning paths.",
      timestamp: "2m"
    },
    {
      id: "2",
      type: "achievement",
      author: "Sarah Chen",
      university: "Stanford",
      content: "Won Global Robotics Competition.",
      timestamp: "10m"
    },
    {
      id: "3",
      type: "event",
      author: "Harvard CS Club",
      university: "Harvard",
      content: "Launching Harvard Hackathon 2026.",
      timestamp: "1h"
    }
  ]
}