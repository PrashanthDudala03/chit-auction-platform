import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Gavel, Clock, TrendingUp, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import auctionService from '../services/auctionService'
import chitService from '../services/chitService'

const Auctions = () => {
  const { isAdmin } = useAuth()
  const [auctions, setAuctions] = useState([])
  const [chits, setChits] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [creating, setCreating] = useState(false)
  const [formData, setFormData] = useState({
    chit_fund_id: '',
    month_number: 1,
    total_pool: '',
    min_bid: '',
    max_bid: ''
  })

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const [auctionsData, chitsData] = await Promise.all([
        auctionService.getAll(),
        chitService.getAll()
      ])
      setAuctions(Array.isArray(auctionsData) ? auctionsData : [])
      setChits(Array.isArray(chitsData) ? chitsData : [])
    } catch (error) {
      console.error('Failed to load data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleChitChange = (chitId) => {
    const selectedChit = chits.find(c => c.id === parseInt(chitId))
    if (selectedChit) {
      const totalPool = parseFloat(selectedChit.monthly_installment) * selectedChit.total_members
      setFormData({
        ...formData,
        chit_fund_id: chitId,
        total_pool: totalPool,
        min_bid: (totalPool * 0.7).toFixed(2),
        max_bid: totalPool,
        month_number: selectedChit.current_month + 1
      })
    }
  }

  const handleCreate = async (e) => {
    e.preventDefault()
    setCreating(true)

    try {
      await auctionService.createAuction({
        chit_fund_id: parseInt(formData.chit_fund_id),
        month_number: parseInt(formData.month_number),
        total_pool: parseFloat(formData.total_pool),
        min_bid: parseFloat(formData.min_bid),
        max_bid: parseFloat(formData.max_bid)
      })

      setShowModal(false)
      setFormData({
        chit_fund_id: '',
        month_number: 1,
        total_pool: '',
        min_bid: '',
        max_bid: ''
      })
      
      await loadData()
      alert('Auction created successfully!')
    } catch (error) {
      alert('Failed to create auction: ' + (error.message || 'Unknown error'))
    } finally {
      setCreating(false)
    }
  }

  if (loading) return <div className="container"><h1 style={{color:'white'}}>Loading...</h1></div>

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <h1 style={{ color: 'white' }}>
          Auctions {isAdmin() && '(Admin)'}
        </h1>
        {isAdmin() && (
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            <Plus size={18} style={{ display: 'inline', marginRight: '8px' }} />
            Create Auction
          </button>
        )}
      </div>

      {auctions.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '60px' }}>
          <Gavel size={64} color="#d1d5db" style={{ margin: '0 auto 20px' }} />
          <h2 style={{ color: '#6b7280' }}>No Auctions Yet</h2>
          {isAdmin() && (
            <button className="btn btn-primary" onClick={() => setShowModal(true)} style={{ marginTop: '20px' }}>
              <Plus size={18} style={{ display: 'inline', marginRight: '8px' }} />
              Create First Auction
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-2">
          {auctions.map((auction) => (
            <Link key={auction.id} to={'/auctions/' + auction.id} style={{ textDecoration: 'none' }}>
              <div className="card" style={{ cursor: 'pointer' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <div>
                    <h3>Month {auction.month_number} Auction</h3>
                    <p style={{ fontSize: '14px', color: '#6b7280', marginTop: '4px' }}>
                      Chit Fund #{auction.chit_fund_id}
                    </p>
                  </div>
                  <span className={'badge badge-' + (auction.status === 'active' ? 'success' : auction.status === 'closed' ? 'info' : 'warning')}>
                    {auction.status_display}
                  </span>
                </div>

                <div style={{ background: '#f9fafb', padding: '16px', borderRadius: '8px', marginBottom: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ color: '#6b7280' }}>Total Pool</span>
                    <span style={{ fontSize: '20px', fontWeight: '700', color: '#667eea' }}>
                      ₹{parseFloat(auction.total_pool).toLocaleString()}
                    </span>
                  </div>
                  {auction.winning_bid && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                      <span style={{ color: '#6b7280' }}>Winning Bid</span>
                      <span style={{ fontWeight: '600', color: '#10b981' }}>
                        ₹{parseFloat(auction.winning_bid).toLocaleString()}
                      </span>
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: '#6b7280' }}>
                  <span>
                    <TrendingUp size={14} style={{ display: 'inline', marginRight: '4px' }} />
                    {auction.bid_count} bids
                  </span>
                  {auction.status === 'active' && (
                    <span style={{ color: '#10b981', fontWeight: '600' }}>
                      <Clock size={14} style={{ display: 'inline', marginRight: '4px' }} />
                      Active
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Create Auction Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '500px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h2>Create New Auction</h2>
              <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={24} color="#6b7280" />
              </button>
            </div>

            <form onSubmit={handleCreate}>
              <div className="input-group">
                <label>Select Chit Fund *</label>
                <select 
                  value={formData.chit_fund_id}
                  onChange={(e) => handleChitChange(e.target.value)}
                  required
                >
                  <option value="">-- Select Chit --</option>
                  {chits.filter(c => c.status === 'active').map(chit => (
                    <option key={chit.id} value={chit.id}>
                      {chit.name} (Month {chit.current_month}/{chit.duration_months})
                    </option>
                  ))}
                </select>
              </div>

              <div className="input-group">
                <label>Month Number *</label>
                <input
                  type="number"
                  value={formData.month_number}
                  onChange={(e) => setFormData({...formData, month_number: e.target.value})}
                  min="1"
                  required
                  readOnly
                />
              </div>

              <div className="input-group">
                <label>Total Pool Amount *</label>
                <input
                  type="number"
                  value={formData.total_pool}
                  onChange={(e) => setFormData({...formData, total_pool: e.target.value})}
                  step="0.01"
                  required
                  readOnly
                />
              </div>

              <div className="input-group">
                <label>Minimum Bid (70% of pool)</label>
                <input
                  type="number"
                  value={formData.min_bid}
                  onChange={(e) => setFormData({...formData, min_bid: e.target.value})}
                  step="0.01"
                />
              </div>

              <div className="input-group">
                <label>Maximum Bid</label>
                <input
                  type="number"
                  value={formData.max_bid}
                  onChange={(e) => setFormData({...formData, max_bid: e.target.value})}
                  step="0.01"
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
                <button type="submit" className="btn btn-primary" disabled={creating} style={{ flex: 1 }}>
                  {creating ? 'Creating...' : 'Create Auction'}
                </button>
                <button type="button" onClick={() => setShowModal(false)} className="btn btn-secondary" style={{ flex: 1 }}>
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

export default Auctions