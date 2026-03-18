export default function Skills() {
  const skills = ["Machine Learning", "Python", "React", "Research"]

  return (
    <div className="bg-[#111827] border border-gray-800 rounded-xl p-4">

      <h3 className="font-semibold mb-3">
        Skills
      </h3>

      <div className="flex flex-wrap gap-2">

        {skills.map((skill) => (
          <span
            key={skill}
            className="text-xs px-3 py-1 bg-indigo-600 rounded-full"
          >
            {skill}
          </span>
        ))}

      </div>

    </div>
  )
}