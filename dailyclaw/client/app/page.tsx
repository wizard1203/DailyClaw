export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center p-24">
      <div className="text-center">
        <h1 className="text-6xl font-bold mb-6">
          Welcome to DailyClaw
        </h1>
        <p className="text-xl text-gray-400 mb-8">
          Your personal AI memory hub for capturing, organizing, and creating content
        </p>
        <div className="space-y-4">
          <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
            Get Started
          </button>
        </div>
      </div>
    </main>
  )
}
