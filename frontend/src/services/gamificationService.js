const gamificationService = {
  awardPoints: async (userId, points, reason) => {
    try {
      const response = await fetch('http://localhost:8002/api/points/award/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: userId, points, reason })
      })
      if (!response.ok) throw new Error('Failed to award points')
      return await response.json()
    } catch (error) {
      console.error('Award points error:', error)
      throw error
    }
  },

  getLeaderboard: async () => {
    try {
      const response = await fetch('http://localhost:8002/api/leaderboard/')
      if (!response.ok) throw new Error('Failed to load leaderboard')
      return await response.json()
    } catch (error) {
      console.error('Leaderboard error:', error)
      throw error
    }
  },

  getAchievements: async (userId) => {
    try {
      const response = await fetch('http://localhost:8002/api/achievements/' + userId + '/')
      if (!response.ok) throw new Error('Failed to load achievements')
      return await response.json()
    } catch (error) {
      console.error('Achievements error:', error)
      throw error
    }
  }
}

export default gamificationService