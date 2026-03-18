export type SearchResult = {
  id: string
  type: "scholar" | "university" | "event" | "project"
  title: string
  subtitle: string
}

export function search(query: string): SearchResult[] {
  const data: SearchResult[] = [
    {
      id: "1",
      type: "scholar",
      title: "Aditya Kumar",
      subtitle: "MIT"
    },
    {
      id: "2",
      type: "university",
      title: "Stanford University",
      subtitle: "California"
    },
    {
      id: "3",
      type: "event",
      title: "Global AI Hackathon",
      subtitle: "Stanford"
    },
    {
      id: "4",
      type: "project",
      title: "AI Tutor System",
      subtitle: "Aditya Kumar"
    }
  ]

  return data.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase())
  )
}