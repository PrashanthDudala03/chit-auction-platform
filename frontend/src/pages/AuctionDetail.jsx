import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Gavel, TrendingUp, DollarSign, Award } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import auctionService from '../services/auctionService'

const AuctionDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, isAdmin } = useAuth()
  const [auction, setAuction] = useState(null)
  const [bids, setBids] = useState([])
  const [loading, setLoading] = useState(true)
  const [bidAmount, setBidAmount] = useState('')
  const [placingBid, setPlacingBid] = useState(false)

  useEffect(() => {
    loadAuctionData()
    
    const interval = setInterval(loadAuctionData, 5000)
    return () => clearInterval(interval)
  }, [id])

  const loadAuctionData = async () => {
    try {
      const [auctionData, bidsData] = await Promise.all([
        auctionService.getById(id),
        auctionService.getBids(id)
      ])
      
      setAuction(auctionData)
      setBids(bidsData)
    } catch (error) {
      console.error('Failed to load auction:', error)
    } finally {
      setLoading(false)
    }
  }

  const handlePlaceBid = async (e) => {
    e.preventDefault()
    
    if (!user) {
      alert('Please login to place a bid')
      return
    }

    if (!bidAmount || parseFloat(bidAmount) <= 0) {
      alert('Please enter a valid bid amount')
      return
    }

    try {
      setPlacingBid(true)
      await auctionService.placeBid(id, user.id, parseFloat(bidAmount))
      
      setBidAmount('')
      await loadAuctionData()
    } catch (error) {
      alert(error.message || 'Failed to place bid')
    } finally {
      setPlacingBid(false)
    }
  }

  const handleCloseAuction = async () => {
    if (!window.confirm('Close this auction and declare winner?')) return
    
    try {
      await auctionService.closeAuction(id)
      await loadAuctionData()
    } catch (error) {
      alert(error.message || 'Failed to close auction')
    }
  }

  if (loading) return <div className="container"><h1 style={{color:'white'}}>Loading...</h1></div>
  if (!auction) return <div className="container"><div className="card">Auction not found</div></div>

  const winningBid = bids.find(b => b.is_winning)

  return (
    <div className="container">
      <button onClick={() => navigate('/auctions')} className="btn btn-secondary" style={{ marginBottom: '24px' }}>
        <ArrowLeft size={18} style={{ display: 'inline', marginRight: '8px' }} />
        Back
      </button>

      <div className="grid grid-2">
        <div className="card">
          <div style={{ marginBottom: '24px' }}>
            <h1 style={{ marginBottom: '8px' }}>Month {auction.month_number} Auction</h1>
            <p style={{ color: '#6b7280' }}>Chit Fund #{auction.chit_fund_id}</p>
          </div>

          <div style={{ background: '#f0fdf4', border: '2px solid #86efac', borderRadius: '12px', padding: '20px', marginBottom: '24px' }}>
            <div style={{ fontSize: '14px', color: '#065f46', marginBottom: '8px' }}>Total Pool Amount</div>
            <div style={{ fontSize: '48px', fontWeight: '900', color: '#10b981' }}>
              ?{parseFloat(auction.total_pool).toLocaleString()}
            </div>
          </div>

          {auction.status === 'active' && !isAdmin() && (
            <form onSubmit={handlePlaceBid}>
              <div className="input-group">
                <label>
                  <Gavel size={16} style={{ display: 'inline', marginRight: '6px' }} />
                  Your Bid Amount
                </label>
                <input
                  type="number"
                  step="100"
                  value={bidAmount}
                  onChange={(e) => setBidAmount(e.target.value)}
                  placeholder="Enter your bid"
                  disabled={placingBid}
                />
                <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '4px' }}>
                  Maximum bid: ?{parseFloat(auction.max_bid).toLocaleString()}
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%' }}
                disabled={placingBid}
              >
                {placingBid ? 'Placing Bid...' : 'Place Bid'}
              </button>
            </form>
          )}

          {isAdmin() && auction.status === 'active' && bids.length > 0 && (
            <button
              onClick={handleCloseAuction}
              className="btn btn-success"
              style={{ width: '100%' }}
            >
              Close Auction
            </button>
          )}

          {auction.status === 'closed' && (
            <div style={{ background: '#dbeafe', border: '2px solid #93c5fd', borderRadius: '12px', padding: '20px' }}>
              <div style={{ fontSize: '14px', color: '#1e40af', marginBottom: '8px', fontWeight: '600' }}>
                <Award size={16} style={{ display: 'inline', marginRight: '6px' }} />
                Auction Closed
              </div>
              <div style={{ fontSize: '16px', color: '#1e40af', marginBottom: '8px' }}>
                Winner: User #{auction.winner_user_id}
              </div>
              <div style={{ fontSize: '20px', fontWeight: '700', color: '#3b82f6' }}>
                Net Payout: ?{parseFloat(auction.net_payout).toLocaleString()}
              </div>
            </div>
          )}
        </div>

        <div className="card">
          <h2 style={{ marginBottom: '20px' }}>
            <TrendingUp size={24} style={{ display: 'inline', marginRight: '8px' }} />
            Bid History ({bids.length})
          </h2>

          {bids.length === 0 ? (
            <p style={{ color: '#9ca3af', textAlign: 'center', padding: '40px' }}>No bids yet</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {bids.map((bid, index) => (
                <div
                  key={bid.id}
                  style={{
                    padding: '16px',
                    background: bid.is_winning ? '#d1fae5' : '#f9fafb',
                    border: bid.is_winning ? '2px solid #10b981' : 'none',
                    borderRadius: '12px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontWeight: '600' }}>
                        User #{bid.user_id}
                        {bid.is_winning && (
                          <span style={{ marginLeft: '8px', fontSize: '12px', padding: '4px 8px', background: '#10b981', color: 'white', borderRadius: '12px' }}>
                            Winning
                          </span>
                        )}
                      </div>
                      <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '4px' }}>
                        {new Date(bid.created_at).toLocaleString()}
                      </div>
                    </div>
                    <div style={{ fontSize: '24px', fontWeight: '700', color: bid.is_winning ? '#10b981' : '#667eea' }}>
                      ?{parseFloat(bid.bid_amount).toLocaleString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AuctionDetail
