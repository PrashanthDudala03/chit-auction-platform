import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Award, Clock, Users, Calendar, Play, Trophy, Timer, Plus, Trash2 } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import chitService from '../services/chitService'

const LuckyDraws = () => {
  const navigate = useNavigate()
  const { isAdmin } = useAuth()
  const [draws, setDraws] = useState([])
  const [chits, setChits] = useState([])
  const [filter, setFilter] = useState('all')
  const [showExecuteModal, setShowExecuteModal] = useState(false)
  const [selectedChit, setSelectedChit] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const chitsData = await chitService.getAllChits()
      setChits(Array.isArray(chitsData) ? chitsData : [])
      
      // Load draws from API when backend is ready
      // For now using mock data
      setDraws([
        {
          id: 1,
          chitName: 'Gold Chit - 10 Lakhs',
          chitId: 1,
          executedDate: '2026-01-29',
          status: 'completed',
          participants: 20,
          winner: 'Member #12'
        }
      ])
    } catch (err) {
      console.error('Failed to load data:', err)
    }
  }

  const handleExecuteDraw = async (e) => {
    e.preventDefault()
    if (!selectedChit) return
    
    setLoading(true)
    try {
      // Call execute draw API
      const response = await fetch('http://localhost:8002/api/draws/execute/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`
        },
        body: JSON.stringify({ chit_fund_id: parseInt(selectedChit) })
      })
      
      if (!response.ok) throw new Error('Failed to execute draw')
      
      const result = await response.json()
      alert(`Draw executed! Winner: Member #${result.winner_id}`)
      
      setShowExecuteModal(false)
      setSelectedChit('')
      loadData()
    } catch (err) {
      alert('Failed to execute draw: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const filteredDraws = draws.filter(d => filter === 'all' || d.status === filter)

  const getStatusColor = (status) => {
    switch(status) {
      case 'scheduled': return '#f59e0b'
      case 'live': return '#ef4444'
      case 'completed': return '#10b981'
      default: return '#6b7280'
    }
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h1 style={{ color: 'white', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Trophy size={36} />
            Lucky Draws {isAdmin() && '(Admin)'}
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px' }}>
            View and manage lucky draw events
          </p>
        </div>
        {isAdmin() && (
          <button
            onClick={() => setShowExecuteModal(true)}
            className="btn btn-primary"
            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <Play size={20} />
            Execute Draw
          </button>
        )}
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '32px' }}>
        {[
          { label: 'Total Draws', value: draws.length, icon: Award, color: '#667eea' },
          { label: 'Scheduled', value: draws.filter(d => d.status === 'scheduled').length, icon: Calendar, color: '#f59e0b' },
          { label: 'Completed', value: draws.filter(d => d.status === 'completed').length, icon: Trophy, color: '#10b981' },
          { label: 'Active Chits', value: chits.filter(c => c.status === 'active').length, icon: Users, color: '#8b5cf6' }
        ].map((stat, idx) => (
          <div key={idx} className="card" style={{ background: `linear-gradient(135deg, ${stat.color} 0%, ${stat.color}dd 100%)`, color: 'white', border: 'none' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div>
                <div style={{ fontSize: '12px', opacity: 0.9, marginBottom: '8px', textTransform: 'uppercase', fontWeight: '600' }}>{stat.label}</div>
                <div style={{ fontSize: '32px', fontWeight: '800' }}>{stat.value}</div>
              </div>
              <stat.icon size={32} style={{ opacity: 0.3 }} />
            </div>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', gap: '12px' }}>
          {['all', 'scheduled', 'completed'].map(status => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              style={{
                padding: '10px 20px',
                background: filter === status ? '#667eea' : 'transparent',
                color: filter === status ? 'white' : '#6b7280',
                border: '2px solid ' + (filter === status ? '#667eea' : '#e5e7eb'),
                borderRadius: '8px',
                fontWeight: '600',
                cursor: 'pointer',
                textTransform: 'capitalize'
              }}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Draws Grid */}
      {filteredDraws.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '60px 20px' }}>
          <Trophy size={64} style={{ color: '#9ca3af', margin: '0 auto 20px' }} />
          <h2>No Draws Found</h2>
          <p style={{ color: '#6b7280', marginTop: '8px' }}>
            {isAdmin() ? 'Click "Execute Draw" to create a new lucky draw' : 'No draws available yet'}
          </p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' }}>
          {filteredDraws.map((draw) => (
            <div key={draw.id} className="card" style={{ cursor: 'pointer' }} onClick={() => navigate(`/draws/${draw.id}`)}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                <span className="badge" style={{ background: getStatusColor(draw.status), color: 'white' }}>
                  {draw.status}
                </span>
                {draw.status === 'completed' && (
                  <span style={{ fontSize: '12px', color: '#10b981', fontWeight: '600' }}>
                    <Trophy size={14} style={{ display: 'inline', marginRight: '4px' }} />
                    Winner: {draw.winner}
                  </span>
                )}
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '12px' }}>{draw.chitName}</h3>
              <div style={{ display: 'flex', gap: '20px', fontSize: '14px', color: '#6b7280' }}>
                <div>
                  <Users size={16} style={{ display: 'inline', marginRight: '4px' }} />
                  {draw.participants} members
                </div>
                <div>
                  <Calendar size={16} style={{ display: 'inline', marginRight: '4px' }} />
                  {draw.executedDate || draw.scheduledDate}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Execute Draw Modal */}
      {showExecuteModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }} onClick={() => setShowExecuteModal(false)}>
          <div className="card" style={{ maxWidth: '500px', width: '100%', margin: '20px' }} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Play size={24} color="#667eea" />
              Execute Lucky Draw
            </h2>
            <p style={{ color: '#6b7280', marginBottom: '24px' }}>
              Select an active chit fund to execute a random lucky draw and select a winner.
            </p>
            <form onSubmit={handleExecuteDraw}>
              <div className="input-group">
                <label>Select Chit Fund</label>
                <select
                  value={selectedChit}
                  onChange={(e) => setSelectedChit(e.target.value)}
                  required
                  disabled={loading}
                >
                  <option value="">Choose a chit fund...</option>
                  {chits.filter(c => c.status === 'active').map(chit => (
                    <option key={chit.id} value={chit.id}>
                      {chit.name} - ₹{parseFloat(chit.total_amount).toLocaleString()}
                    </option>
                  ))}
                </select>
              </div>
              <div style={{ background: '#fef3c7', border: '1px solid #fbbf24', borderRadius: '8px', padding: '12px', marginTop: '16px' }}>
                <div style={{ fontSize: '14px', color: '#92400e', fontWeight: '600' }}>⚠️ Important</div>
                <div style={{ fontSize: '13px', color: '#92400e', marginTop: '4px' }}>
                  This will randomly select a winner from eligible members who haven't won yet.
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }} disabled={loading}>
                  {loading ? 'Executing...' : 'Execute Draw'}
                </button>
                <button type="button" onClick={() => setShowExecuteModal(false)} className="btn btn-secondary" style={{ flex: 1 }} disabled={loading}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default LuckyDraws