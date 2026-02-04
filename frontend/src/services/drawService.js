import apiClient from './apiClient'

const drawService = {
  getAllDraws: async (chitFundId = null) => {
    const url = chitFundId ? `/draws?chit_fund_id=${chitFundId}` : '/draws'
    const response = await apiClient.get(url)
    return Array.isArray(response.data) ? response.data : (response.data?.results || [])
  },

  getDraw: async (id) => {
    const response = await apiClient.get(`/draws/${id}`)
    return response.data
  },

  executeDraw: async (chitFundId) => {
    const response = await apiClient.post('/draws/execute', {
      chit_fund_id: chitFundId
    })
    return response.data
  },

  deleteDraw: async (id) => {
    const response = await apiClient.delete(`/draws/${id}`)
    return response.data
  },

  getDrawHistory: async (chitFundId) => {
    const response = await apiClient.get(`/draws/history/${chitFundId}`)
    return Array.isArray(response.data) ? response.data : (response.data?.results || [])
  },
}

export default drawService