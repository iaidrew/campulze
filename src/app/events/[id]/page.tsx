export default function EventDetail() {
  return (
    <main className="p-6 max-w-3xl mx-auto space-y-6">

      <div className="h-60 bg-gray-700 rounded-xl"></div>

      <h1 className="text-2xl font-bold">
        Global AI Hackathon
      </h1>

      <p className="text-gray-400">
        Hosted by Stanford University
      </p>

      <div className="bg-[#111827] border border-gray-800 rounded-xl p-4">

        <h3 className="font-semibold mb-2">
          Description
        </h3>

        <p className="text-sm text-gray-300">
          Join the world's largest AI hackathon and build innovative
          solutions with global teams.
        </p>

      </div>

      <button className="bg-indigo-600 hover:bg-indigo-500 px-6 py-3 rounded-lg">
        Apply Now
      </button>

    </main>
  )
}