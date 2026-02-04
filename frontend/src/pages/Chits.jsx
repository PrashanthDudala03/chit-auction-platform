import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import chitService from '../services/chitService'
import { Users, DollarSign, Calendar, TrendingUp, Plus, Search, Filter, AlertCircle, Clock, Award } from 'lucide-react'

const Chits = () => {
  const { isAdmin } = useAuth()
  const [chits, setChits] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  useEffect(() => {
    loadChits()
  }, [])

  const loadChits = async () => {
    try {
      setLoading(true)
      const data = await chitService.getAllChits()
      setChits(Array.isArray(data) ? data : [])
    } catch (err) {
      setError('Failed to load chit funds')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return '#10b981'
      case 'pending': return '#f59e0b'
      case 'completed': return '#6b7280'
      default: return '#ef4444'
    }
  }

  const filteredChits = chits.filter(chit => {
    const matchesSearch = chit.name?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === 'all' || chit.status === filterStatus
    return matchesSearch && matchesFilter
  })

  if (loading) {
    return (
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' }}>
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="card" style={{ background: 'linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite', height: '280px' }}></div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div>
            <h1 style={{ color: 'white', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Users size={36} />
              Chit Funds {isAdmin() && '(Admin)'}
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px' }}>
              {isAdmin() ? 'Manage all chit funds' : 'Browse and join chit funds'}
            </p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
          <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '20px', borderRadius: '12px', color: 'white' }}>
            <div style={{ fontSize: '12px', opacity: 0.9, marginBottom: '4px', textTransform: 'uppercase', fontWeight: '600', letterSpacing: '1px' }}>Total</div>
            <div style={{ fontSize: '32px', fontWeight: '800' }}>{chits.length}</div>
            <div style={{ fontSize: '11px', opacity: 0.8, marginTop: '4px' }}>All chit funds</div>
          </div>
          <div style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', padding: '20px', borderRadius: '12px', color: 'white' }}>
            <div style={{ fontSize: '12px', opacity: 0.9, marginBottom: '4px', textTransform: 'uppercase', fontWeight: '600', letterSpacing: '1px' }}>Active</div>
            <div style={{ fontSize: '32px', fontWeight: '800' }}>{chits.filter(c => c.status === 'active').length}</div>
            <div style={{ fontSize: '11px', opacity: 0.8, marginTop: '4px' }}>Currently running</div>
          </div>
          <div style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)', padding: '20px', borderRadius: '12px', color: 'white' }}>
            <div style={{ fontSize: '12px', opacity: 0.9, marginBottom: '4px', textTransform: 'uppercase', fontWeight: '600', letterSpacing: '1px' }}>Pending</div>
            <div style={{ fontSize: '32px', fontWeight: '800' }}>{chits.filter(c => c.status === 'pending').length}</div>
            <div style={{ fontSize: '11px', opacity: 0.8, marginTop: '4px' }}>Starting soon</div>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '24px', background: 'white' }}>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '250px', position: 'relative' }}>
            <Search size={20} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
            <input
              type="text"
              placeholder="Search chit funds..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ width: '100%', padding: '14px 14px 14px 46px', border: '2px solid #e5e7eb', borderRadius: '10px', fontSize: '14px', fontWeight: '500' }}
            />
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button 
              onClick={() => setFilterStatus('all')}
              style={{ padding: '10px 20px', borderRadius: '10px', border: '2px solid #e5e7eb', background: filterStatus === 'all' ? '#667eea' : 'white', color: filterStatus === 'all' ? 'white' : '#1f2937', fontWeight: '600', fontSize: '14px', cursor: 'pointer' }}
            >
              All
            </button>
            <button 
              onClick={() => setFilterStatus('active')}
              style={{ padding: '10px 20px', borderRadius: '10px', border: '2px solid #e5e7eb', background: filterStatus === 'active' ? '#10b981' : 'white', color: filterStatus === 'active' ? 'white' : '#1f2937', fontWeight: '600', fontSize: '14px', cursor: 'pointer' }}
            >
              Active
            </button>
            <button 
              onClick={() => setFilterStatus('pending')}
              style={{ padding: '10px 20px', borderRadius: '10px', border: '2px solid #e5e7eb', background: filterStatus === 'pending' ? '#f59e0b' : 'white', color: filterStatus === 'pending' ? 'white' : '#1f2937', fontWeight: '600', fontSize: '14px', cursor: 'pointer' }}
            >
              Pending
            </button>
          </div>
        </div>
      </div>

      {error && (
        <div className="alert alert-error">
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      {filteredChits.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '80px 20px', background: 'white' }}>
          <Users size={64} style={{ color: '#9ca3af', margin: '0 auto 20px' }} />
          <h2 style={{ color: '#1f2937', marginBottom: '12px' }}>No Chit Funds Found</h2>
          <p style={{ color: '#6b7280' }}>
            {searchTerm || filterStatus !== 'all' ? 'Try adjusting your filters' : 'No chit funds available yet'}
          </p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: '24px' }}>
          {filteredChits.map((chit) => (
            <Link key={chit.id} to={`/chits/${chit.id}`} style={{ textDecoration: 'none' }}>
              <div className="card" style={{ cursor: 'pointer', border: '2px solid #e5e7eb', background: 'white' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <span className="badge" style={{ background: getStatusColor(chit.status), color: 'white', textTransform: 'capitalize' }}>
                    {chit.status}
                  </span>
                  <span style={{ fontSize: '13px', color: '#6b7280', fontWeight: '600' }}>
                    ID: {chit.id}
                  </span>
                </div>
                <h3 style={{ fontSize: '22px', fontWeight: '700', color: '#1f2937', marginBottom: '16px' }}>
                  {chit.name}
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', padding: '16px', background: '#f9fafb', borderRadius: '12px' }}>
                  <div>
                    <div style={{ fontSize: '11px', color: '#6b7280', marginBottom: '4px', fontWeight: '600', textTransform: 'uppercase' }}>Total Pool</div>
                    <div style={{ fontSize: '20px', fontWeight: '800', color: '#667eea' }}>
                      ₹{parseFloat(chit.total_amount).toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: '11px', color: '#6b7280', marginBottom: '4px', fontWeight: '600', textTransform: 'uppercase' }}>Monthly EMI</div>
                    <div style={{ fontSize: '20px', fontWeight: '800', color: '#10b981' }}>
                      ₹{parseFloat(chit.monthly_installment).toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
    </div>
  )
}

export default Chits