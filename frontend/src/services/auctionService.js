const auctionService = {
  getAll: async () => {
    try {
      const response = await fetch('http://localhost:8003/api/auctions/')
      if (!response.ok) throw new Error('Failed to load auctions')
      return await response.json()
    } catch (error) {
      console.error('Auction service error:', error)
      throw error
    }
  },

  getById: async (id) => {
    try {
      const response = await fetch('http://localhost:8003/api/auctions/' + id + '/')
      if (!response.ok) throw new Error('Failed to load auction')
      return await response.json()
    } catch (error) {
      console.error('Auction service error:', error)
      throw error
    }
  },

  createAuction: async (auctionData) => {
    try {
      const response = await fetch('http://localhost:8003/api/auctions/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(auctionData)
      })
      
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to create auction')
      }
      
      return data
    } catch (error) {
      console.error('Create auction error:', error)
      throw error
    }
  },

  placeBid: async (auctionId, userId, bidAmount) => {
    try {
      const response = await fetch('http://localhost:8003/api/auctions/' + auctionId + '/place_bid/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: userId, bid_amount: bidAmount })
      })
      
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to place bid')
      }
      
      return data
    } catch (error) {
      console.error('Place bid error:', error)
      throw error
    }
  },

  getBids: async (auctionId) => {
    try {
      const response = await fetch('http://localhost:8003/api/auctions/' + auctionId + '/bids/')
      if (!response.ok) throw new Error('Failed to load bids')
      return await response.json()
    } catch (error) {
      console.error('Get bids error:', error)
      throw error
    }
  },

  closeAuction: async (auctionId, commissionPercentage = 5) => {
    try {
      const response = await fetch('http://localhost:8003/api/auctions/' + auctionId + '/close/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ commission_percentage: commissionPercentage })
      })
      
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to close auction')
      }
      
      return data
    } catch (error) {
      console.error('Close auction error:', error)
      throw error
    }
  },

  deleteAuction: async (id) => {
    try {
      const response = await fetch('http://localhost:8003/api/auctions/' + id + '/', {
        method: 'DELETE'
      })
      
      if (!response.ok && response.status !== 204) {
        throw new Error('Failed to delete auction')
      }
      
      return { success: true }
    } catch (error) {
      console.error('Delete auction error:', error)
      throw error
    }
  },

  updateAuction: async (id, auctionData) => {
    try {
      const response = await fetch('http://localhost:8003/api/auctions/' + id + '/', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(auctionData)
      })
      
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to update auction')
      }
      
      return data
    } catch (error) {
      console.error('Update auction error:', error)
      throw error
    }
  }
}

export default auctionService