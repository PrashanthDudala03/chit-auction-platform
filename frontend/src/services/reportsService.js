const reportsService = {
  getFinancialReport: async () => {
    try {
      const response = await fetch('http://localhost:8002/api/reports/financial/')
      if (!response.ok) throw new Error('Failed to load financial report')
      return await response.json()
    } catch (error) {
      console.error('Financial report error:', error)
      throw error
    }
  },

  getMemberReport: async () => {
    try {
      const response = await fetch('http://localhost:8002/api/reports/members/')
      if (!response.ok) throw new Error('Failed to load member report')
      return await response.json()
    } catch (error) {
      console.error('Member report error:', error)
      throw error
    }
  },

  getChitPerformance: async () => {
    try {
      const response = await fetch('http://localhost:8002/api/reports/chits/')
      if (!response.ok) throw new Error('Failed to load chit performance')
      return await response.json()
    } catch (error) {
      console.error('Chit performance error:', error)
      throw error
    }
  }
}

export default reportsService