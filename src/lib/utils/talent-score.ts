type TalentMetrics = {
  projects: number
  achievements: number
  events: number
  engagement: number
}

export function calculateTalentScore(metrics: TalentMetrics) {
  const projectScore = metrics.projects * 50
  const achievementScore = metrics.achievements * 80
  const eventScore = metrics.events * 40
  const engagementScore = metrics.engagement * 10

  return projectScore + achievementScore + eventScore + engagementScore
}