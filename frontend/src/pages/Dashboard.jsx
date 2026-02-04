import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { TrendingUp, Users, DollarSign, Activity, ArrowRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import chitService from '../services/chitService'
import auctionService from '../services/auctionService'

const Dashboard = () => {
  const { user, isAdmin } = useAuth()
  const [stats, setStats] = useState({
    totalChits: 0,
    activeAuctions: 0,
    walletBalance: 0,
    totalMembers: 0
  })
  const [recentChits, setRecentChits] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      const [chitsData, auctionsData] = await Promise.all([
        chitService.getAll(),
        auctionService.getAll()
      ])

      const chits = Array.isArray(chitsData) ? chitsData : []
      const auctions = Array.isArray(auctionsData) ? auctionsData : []

      setStats({
        totalChits: chits.length,
        activeAuctions: auctions.filter(a => a.status === 'active').length,
        walletBalance: parseFloat(user?.wallet_balance || 0),
        totalMembers: chits.reduce((sum, chit) => sum + (chit.joined_members || 0), 0)
      })

      setRecentChits(chits.slice(0, 4))
    } catch (error) {
      console.error('Failed to load dashboard:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="container">
        <h1 style={{ color: 'white' }}>Loading...</h1>
      </div>
    )
  }

  return (
    <div className="container">
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ color: 'white', marginBottom: '8px' }}>
          Welcome back, {user?.username || 'User'}!
        </h1>
        <p style={{ color: '#9ca3af' }}>
          {isAdmin() ? 'Admin Dashboard' : 'Your chit fund overview'}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-4" style={{ marginBottom: '32px' }}>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ color: '#9ca3af', fontSize: '14px', marginBottom: '8px' }}>Total Chits</p>
              <h2 style={{ fontSize: '32px', fontWeight: '700' }}>{stats.totalChits}</h2>
            </div>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Users size={24} color="white" />
            </div>
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ color: '#9ca3af', fontSize: '14px', marginBottom: '8px' }}>Active Auctions</p>
              <h2 style={{ fontSize: '32px', fontWeight: '700' }}>{stats.activeAuctions}</h2>
            </div>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Activity size={24} color="white" />
            </div>
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ color: '#9ca3af', fontSize: '14px', marginBottom: '8px' }}>Wallet Balance</p>
              <h2 style={{ fontSize: '32px', fontWeight: '700' }}>?{stats.walletBalance.toLocaleString()}</h2>
            </div>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <DollarSign size={24} color="white" />
            </div>
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ color: '#9ca3af', fontSize: '14px', marginBottom: '8px' }}>Total Members</p>
              <h2 style={{ fontSize: '32px', fontWeight: '700' }}>{stats.totalMembers}</h2>
            </div>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <TrendingUp size={24} color="white" />
            </div>
          </div>
        </div>
      </div>

      {/* Recent Chits */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h2>Recent Chit Funds</h2>
          <Link to="/chits" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#667eea', fontWeight: '600', textDecoration: 'none' }}>
            View All
            <ArrowRight size={20} />
          </Link>
        </div>

        {recentChits.length === 0 ? (
          <p style={{ color: '#9ca3af', textAlign: 'center', padding: '40px' }}>No chit funds yet</p>
        ) : (
          <div className="grid grid-2">
            {recentChits.map((chit) => (
              <Link key={chit.id} to={'/chits/' + chit.id} style={{ textDecoration: 'none' }}>
                <div style={{ padding: '16px', background: '#1a1d29', borderRadius: '12px', border: '2px solid #374151', transition: 'all 0.2s', cursor: 'pointer' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <h3 style={{ fontSize: '16px', color: 'white' }}>{chit.name}</h3>
                    <span className={'badge badge-' + (chit.status === 'active' ? 'success' : 'warning')}>
                      {chit.status_display || chit.status}
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: '#9ca3af' }}>
                    <span>?{parseFloat(chit.total_amount).toLocaleString()}</span>
                    <span>{chit.joined_members}/{chit.total_members} members</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      {isAdmin() && (
        <div className="card" style={{ marginTop: '24px' }}>
          <h2 style={{ marginBottom: '20px' }}>Quick Actions</h2>
          <div className="grid grid-3">
            <Link to="/chits" className="btn btn-primary" style={{ textDecoration: 'none', textAlign: 'center' }}>
              Create Chit Fund
            </Link>
            <Link to="/auctions" className="btn btn-primary" style={{ textDecoration: 'none', textAlign: 'center' }}>
              Schedule Auction
            </Link>
            <Link to="/schedule" className="btn btn-primary" style={{ textDecoration: 'none', textAlign: 'center' }}>
              Manage Events
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard