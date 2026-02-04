const chitService = {
  // Alias for backward compatibility
  getAllChits: async () => {
    try {
      const response = await fetch('http://localhost:8002/api/chits/')
      if (!response.ok) throw new Error('Failed to load chits')
      return await response.json()
    } catch (error) {
      console.error('Chit service error:', error)
      throw error
    }
  },

  getAll: async () => {
    try {
      const response = await fetch('http://localhost:8002/api/chits/')
      if (!response.ok) throw new Error('Failed to load chits')
      return await response.json()
    } catch (error) {
      console.error('Chit service error:', error)
      throw error
    }
  },

  getById: async (id) => {
    try {
      const response = await fetch('http://localhost:8002/api/chits/' + id + '/')
      if (!response.ok) throw new Error('Failed to load chit')
      return await response.json()
    } catch (error) {
      console.error('Chit service error:', error)
      throw error
    }
  },

  create: async (chitData) => {
    try {
      const response = await fetch('http://localhost:8002/api/chits/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(chitData)
      })
      if (!response.ok) throw new Error('Failed to create chit')
      return await response.json()
    } catch (error) {
      console.error('Chit service error:', error)
      throw error
    }
  },

  joinChit: async (chitId, userId) => {
    try {
      const response = await fetch('http://localhost:8002/api/chits/' + chitId + '/join/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: userId })
      })
      
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to join chit')
      }
      
      return data
    } catch (error) {
      console.error('Join chit error:', error)
      throw error
    }
  },

  checkMembership: async (chitId, userId) => {
    try {
      const response = await fetch('http://localhost:8002/api/chits/' + chitId + '/check_membership/?user_id=' + userId)
      if (!response.ok) throw new Error('Failed to check membership')
      return await response.json()
    } catch (error) {
      console.error('Check membership error:', error)
      throw error
    }
  },

  getMembers: async (chitId) => {
    try {
      const response = await fetch('http://localhost:8002/api/chits/' + chitId + '/members/')
      if (!response.ok) throw new Error('Failed to load members')
      return await response.json()
    } catch (error) {
      console.error('Get members error:', error)
      return []
    }
  },

  removeMember: async (chitId, memberId) => {
    try {
      const response = await fetch('http://localhost:8002/api/chits/' + chitId + '/members/' + memberId + '/', {
        method: 'DELETE'
      })
      if (!response.ok) throw new Error('Failed to remove member')
      return await response.json()
    } catch (error) {
      console.error('Remove member error:', error)
      throw error
    }
  },

  getPayments: async (chitId, memberId = null) => {
    try {
      const url = 'http://localhost:8002/api/chits/' + chitId + '/payments/' + (memberId ? '?member_id=' + memberId : '')
      const response = await fetch(url)
      if (!response.ok) throw new Error('Failed to load payments')
      return await response.json()
    } catch (error) {
      console.error('Get payments error:', error)
      return []
    }
  },

  recordPayment: async (chitId, paymentData) => {
    try {
      const response = await fetch('http://localhost:8002/api/chits/' + chitId + '/payments/record/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(paymentData)
      })
      
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to record payment')
      }
      
      return data
    } catch (error) {
      console.error('Record payment error:', error)
      throw error
    }
  },

  getTransactions: async (chitId) => {
    try {
      const response = await fetch('http://localhost:8002/api/chits/' + chitId + '/transactions/')
      if (!response.ok) throw new Error('Failed to load transactions')
      return await response.json()
    } catch (error) {
      console.error('Get transactions error:', error)
      return []
    }
  },

  executeMonth: async (chitId, executionType) => {
    try {
      const response = await fetch('http://localhost:8002/api/chits/' + chitId + '/execute_month/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ execution_type: executionType })
      })
      
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to execute month')
      }
      
      return data
    } catch (error) {
      console.error('Execute month error:', error)
      throw error
    }
  },

  getMonthExecutions: async (chitId) => {
    try {
      const response = await fetch('http://localhost:8002/api/chits/' + chitId + '/month_executions/')
      if (!response.ok) throw new Error('Failed to load month executions')
      return await response.json()
    } catch (error) {
      console.error('Get month executions error:', error)
      return []
    }
  },

  getProjections: async (chitId, memberId = null) => {
    try {
      const url = 'http://localhost:8002/api/chits/' + chitId + '/projections/' + (memberId ? '?member_id=' + memberId : '')
      const response = await fetch(url)
      if (!response.ok) throw new Error('Failed to load projections')
      return await response.json()
    } catch (error) {
      console.error('Get projections error:', error)
      return []
    }
  },

  calculateProjections: async (chitId) => {
    try {
      const response = await fetch('http://localhost:8002/api/chits/' + chitId + '/calculate_projections/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      })
      
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to calculate projections')
      }
      
      return data
    } catch (error) {
      console.error('Calculate projections error:', error)
      throw error
    }
  }
}

export default chitService