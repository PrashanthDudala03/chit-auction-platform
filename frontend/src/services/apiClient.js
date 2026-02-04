import axios from 'axios'

const AUTH_API_URL = import.meta.env.VITE_AUTH_API_URL || 'http://localhost:8001'
const CHIT_API_URL = import.meta.env.VITE_CHIT_API_URL || 'http://localhost:8002'
const AUCTION_API_URL = import.meta.env.VITE_AUCTION_API_URL || 'http://localhost:8003'

const createApiClient = (baseURL) => {
  const client = axios.create({
    baseURL,
    headers: {
      'Content-Type': 'application/json',
    },
  })

  client.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem('access_token')
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
      return config
    },
    (error) => Promise.reject(error)
  )

  client.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')
        localStorage.removeItem('user')
        window.location.href = '/login'
      }
      return Promise.reject(error)
    }
  )

  return client
}

export const authClient = createApiClient(AUTH_API_URL)
export const chitClient = createApiClient(CHIT_API_URL)
export const auctionClient = createApiClient(AUCTION_API_URL)

export default { authClient, chitClient, auctionClient }
