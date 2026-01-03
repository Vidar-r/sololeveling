import TaskList from '@/components/TaskList'

export default function Home() {
  return (
    <main className="min-h-screen bg-sl-darker">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-sl-dark via-sl-darker to-sl-darker opacity-50"></div>
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Player Status Header */}
        <div className="mb-8">
          <div className="relative border-2 border-sl-neon rounded-lg p-6 bg-sl-dark/50 backdrop-blur-sm shadow-neon-sm">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-sl-neon/10 to-transparent"></div>
            <div className="relative z-10">
              <h1 className="text-4xl md:text-5xl font-bold mb-2 text-shadow-neon text-sl-neon">
                PLAYER STATUS
              </h1>
              <div className="h-1 w-32 bg-gradient-to-r from-sl-neon to-transparent mt-2"></div>
            </div>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* Status Card 1 */}
          <div className="border-2 border-sl-blue rounded-lg p-6 bg-sl-dark/30 backdrop-blur-sm hover:border-sl-neon transition-all duration-300 hover:shadow-neon-sm">
            <h2 className="text-xl font-semibold text-sl-blue-light mb-4">Level</h2>
            <p className="text-4xl font-bold text-sl-neon">1</p>
          </div>

          {/* Status Card 2 */}
          <div className="border-2 border-sl-blue rounded-lg p-6 bg-sl-dark/30 backdrop-blur-sm hover:border-sl-neon transition-all duration-300 hover:shadow-neon-sm">
            <h2 className="text-xl font-semibold text-sl-blue-light mb-4">HP</h2>
            <p className="text-4xl font-bold text-sl-neon">100/100</p>
          </div>

          {/* Status Card 3 */}
          <div className="border-2 border-sl-blue rounded-lg p-6 bg-sl-dark/30 backdrop-blur-sm hover:border-sl-neon transition-all duration-300 hover:shadow-neon-sm">
            <h2 className="text-xl font-semibold text-sl-blue-light mb-4">MP</h2>
            <p className="text-4xl font-bold text-sl-neon">50/50</p>
          </div>

          {/* Status Card 4 */}
          <div className="border-2 border-sl-blue rounded-lg p-6 bg-sl-dark/30 backdrop-blur-sm hover:border-sl-neon transition-all duration-300 hover:shadow-neon-sm">
            <h2 className="text-xl font-semibold text-sl-blue-light mb-4">STR</h2>
            <p className="text-4xl font-bold text-sl-neon">10</p>
          </div>

          {/* Status Card 5 */}
          <div className="border-2 border-sl-blue rounded-lg p-6 bg-sl-dark/30 backdrop-blur-sm hover:border-sl-neon transition-all duration-300 hover:shadow-neon-sm">
            <h2 className="text-xl font-semibold text-sl-blue-light mb-4">VIT</h2>
            <p className="text-4xl font-bold text-sl-neon">10</p>
          </div>

          {/* Status Card 6 */}
          <div className="border-2 border-sl-blue rounded-lg p-6 bg-sl-dark/30 backdrop-blur-sm hover:border-sl-neon transition-all duration-300 hover:shadow-neon-sm">
            <h2 className="text-xl font-semibold text-sl-blue-light mb-4">AGI</h2>
            <p className="text-4xl font-bold text-sl-neon">10</p>
          </div>
        </div>

        {/* Task List Component */}
        <TaskList />

        {/* Additional Info Section */}
        <div className="mt-8 border-2 border-sl-blue rounded-lg p-6 bg-sl-dark/30 backdrop-blur-sm">
          <h2 className="text-2xl font-semibold text-sl-blue-light mb-4">System Messages</h2>
          <div className="space-y-2">
            <p className="text-sl-neon/80">[System] Player initialized...</p>
            <p className="text-sl-neon/80">[System] Welcome to the Shadow Monarch System</p>
          </div>
        </div>
      </div>
    </main>
  )
}

