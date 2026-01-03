'use client'

import { useState, useEffect } from 'react'

type QuestCategory = 'Strength' | 'Intelligence' | 'Agility'

interface Quest {
  id: string
  title: string
  category: QuestCategory
  completed: boolean
  xp: number
}

const categoryColors = {
  Strength: 'border-red-500 text-red-400 bg-red-500/10',
  Intelligence: 'border-blue-500 text-blue-400 bg-blue-500/10',
  Agility: 'border-green-500 text-green-400 bg-green-500/10',
}

const categoryIcons = {
  Strength: '💪',
  Intelligence: '🧠',
  Agility: '⚡',
}

export default function TaskList() {
  const [quests, setQuests] = useState<Quest[]>([])
  const [newQuestTitle, setNewQuestTitle] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<QuestCategory>('Strength')
  const [totalXP, setTotalXP] = useState(0)
  const [showAnimation, setShowAnimation] = useState(false)
  const [completedQuestTitle, setCompletedQuestTitle] = useState('')
  const [xpToLevel, setXpToLevel] = useState(100)
  const [currentLevel, setCurrentLevel] = useState(1)

  useEffect(() => {
    const xpForNextLevel = currentLevel * 100
    if (totalXP >= xpForNextLevel) {
      setCurrentLevel(prev => prev + 1)
      setXpToLevel(xpForNextLevel)
    }
  }, [totalXP, currentLevel])

  const addQuest = () => {
    if (newQuestTitle.trim() === '') return

    const newQuest: Quest = {
      id: Date.now().toString(),
      title: newQuestTitle,
      category: selectedCategory,
      completed: false,
      xp: 10,
    }

    setQuests([...quests, newQuest])
    setNewQuestTitle('')
  }

  const completeQuest = (id: string) => {
    const quest = quests.find(q => q.id === id)
    if (!quest || quest.completed) return

    setQuests(quests.map(q => 
      q.id === id ? { ...q, completed: true } : q
    ))

    setTotalXP(prev => prev + quest.xp)
    setCompletedQuestTitle(quest.title)
    setShowAnimation(true)

    setTimeout(() => {
      setShowAnimation(false)
    }, 3000)
  }

  const deleteQuest = (id: string) => {
    setQuests(quests.filter(q => q.id !== id))
  }

  const progressPercentage = ((totalXP % xpToLevel) / xpToLevel) * 100

  return (
    <div className="space-y-6">
      {/* XP Progress Bar */}
      <div className="border-2 border-sl-blue rounded-lg p-6 bg-sl-dark/30 backdrop-blur-sm">
        <div className="flex justify-between items-center mb-2">
          <div>
            <h3 className="text-xl font-semibold text-sl-blue-light">Level {currentLevel}</h3>
            <p className="text-sm text-sl-neon/70">Total XP: {totalXP}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-sl-neon/70">
              {totalXP % xpToLevel} / {xpToLevel} XP to Level {currentLevel + 1}
            </p>
          </div>
        </div>
        <div className="w-full h-6 bg-sl-darker rounded-full overflow-hidden border border-sl-blue/50">
          <div 
            className="h-full bg-gradient-to-r from-sl-neon to-sl-blue-light transition-all duration-500 ease-out"
            style={{ width: `${progressPercentage}%` }}
          >
            <div className="h-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Add Quest Form */}
      <div className="border-2 border-sl-blue rounded-lg p-6 bg-sl-dark/30 backdrop-blur-sm">
        <h2 className="text-2xl font-semibold text-sl-blue-light mb-4">Add Daily Quest</h2>
        <div className="space-y-4">
          <input
            type="text"
            value={newQuestTitle}
            onChange={(e) => setNewQuestTitle(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addQuest()}
            placeholder="Enter quest title..."
            className="w-full px-4 py-3 bg-sl-darker border-2 border-sl-blue rounded-lg text-white placeholder-slate-500 focus:border-sl-neon focus:outline-none focus:shadow-neon-sm transition-all"
          />
          <div className="flex gap-4">
            {(['Strength', 'Intelligence', 'Agility'] as QuestCategory[]).map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-lg border-2 font-semibold transition-all ${
                  selectedCategory === category
                    ? `${categoryColors[category]} border-opacity-100 shadow-neon-sm`
                    : 'border-slate-600 text-slate-400 hover:border-slate-500'
                }`}
              >
                {categoryIcons[category]} {category}
              </button>
            ))}
          </div>
          <button
            onClick={addQuest}
            className="w-full px-6 py-3 bg-gradient-to-r from-sl-blue to-sl-neon text-white font-bold rounded-lg hover:shadow-neon transition-all duration-300"
          >
            Add Quest
          </button>
        </div>
      </div>

      {/* Quest List */}
      <div className="border-2 border-sl-blue rounded-lg p-6 bg-sl-dark/30 backdrop-blur-sm">
        <h2 className="text-2xl font-semibold text-sl-blue-light mb-4">
          Daily Quests ({quests.filter(q => !q.completed).length} active)
        </h2>
        <div className="space-y-3">
          {quests.length === 0 ? (
            <p className="text-slate-500 text-center py-8">No quests yet. Add your first quest above!</p>
          ) : (
            quests.map((quest) => (
              <div
                key={quest.id}
                className={`border-2 rounded-lg p-4 transition-all duration-300 ${
                  quest.completed
                    ? 'border-slate-600 bg-slate-800/30 opacity-50'
                    : `${categoryColors[quest.category]} hover:shadow-neon-sm`
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{categoryIcons[quest.category]}</span>
                    <div>
                      <h3 className={`font-semibold ${quest.completed ? 'line-through text-slate-500' : ''}`}>
                        {quest.title}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`text-xs px-2 py-1 rounded ${
                          quest.category === 'Strength' ? 'bg-red-500/20 text-red-400' :
                          quest.category === 'Intelligence' ? 'bg-blue-500/20 text-blue-400' :
                          'bg-green-500/20 text-green-400'
                        }`}>
                          {quest.category}
                        </span>
                        <span className="text-xs text-sl-neon">+{quest.xp} XP</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {!quest.completed && (
                      <button
                        onClick={() => completeQuest(quest.id)}
                        className="px-4 py-2 bg-gradient-to-r from-sl-blue to-sl-neon text-white font-semibold rounded-lg hover:shadow-neon transition-all duration-300"
                      >
                        Complete
                      </button>
                    )}
                    <button
                      onClick={() => deleteQuest(quest.id)}
                      className="px-4 py-2 bg-red-600/20 text-red-400 border border-red-600/50 rounded-lg hover:bg-red-600/30 transition-all"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Quest Cleared Animation */}
      {showAnimation && (
        <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-50">
          <div className="animate-bounce text-center">
            <div className="text-6xl mb-4 animate-pulse">✨</div>
            <h2 className="text-5xl font-bold text-sl-neon text-shadow-neon animate-pulse">
              QUEST CLEARED!
            </h2>
            <p className="text-2xl text-sl-blue-light mt-2 animate-pulse">
              {completedQuestTitle}
            </p>
            <p className="text-xl text-sl-neon mt-4 animate-pulse">
              +10 XP
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

