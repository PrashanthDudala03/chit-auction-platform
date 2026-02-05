const creditService = {
  getScore: async (userId) => {
    try {
      const response = await fetch('http://localhost:8002/api/credit-score/' + userId + '/')
      if (!response.ok) throw new Error('Failed to load credit score')
      return await response.json()
    } catch (error) {
      console.error('Credit service error:', error)
      throw error
    }
  },

  calculateScore: async (userId) => {
    try {
      const response = await fetch('http://localhost:8002/api/credit-score/' + userId + '/calculate/', {
        method: 'POST'
      })
      if (!response.ok) throw new Error('Failed to calculate score')
      return await response.json()
    } catch (error) {
      console.error('Calculate score error:', error)
      throw error
    }
  }
}

export default creditService