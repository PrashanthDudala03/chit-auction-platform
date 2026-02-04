import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Gift, Users, Award, Sparkles } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import drawService from '../services/drawService'

const DrawDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isAdmin } = useAuth()
  const [draw, setDraw] = useState(null)
  const [participants, setParticipants] = useState([])
  const [loading, setLoading] = useState(true)
  const [executing, setExecuting] = useState(false)

  useEffect(() => {
    loadDrawData()
  }, [id])

  const loadDrawData = async () => {
    try {
      const [drawData, participantsData] = await Promise.all([
        drawService.getById(id),
        drawService.getParticipants(id)
      ])
      
      setDraw(drawData)
      setParticipants(participantsData)
    } catch (error) {
      console.error('Failed to load draw:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleExecuteDraw = async () => {
    if (!window.confirm('Execute this lucky draw and select a winner?')) return
    
    try {
      setExecuting(true)
      const result = await drawService.executeDraw(id)
      
      alert('Winner selected: User #' + result.winner_user_id + ' (Ticket #' + result.winner_ticket + ')')
      
      await loadDrawData()
    } catch (error) {
      alert(error.message || 'Failed to execute draw')
    } finally {
      setExecuting(false)
    }
  }

  if (loading) return <div className="container"><h1 style={{color:'white'}}>Loading...</h1></div>
  if (!draw) return <div className="container"><div className="card">Draw not found</div></div>

  return (
    <div className="container">
      <button onClick={() => navigate('/draws')} className="btn btn-secondary" style={{ marginBottom: '24px' }}>
        <ArrowLeft size={18} style={{ display: 'inline', marginRight: '8px' }} />
        Back
      </button>

      <div className="grid grid-2">
        <div className="card">
          <div style={{ marginBottom: '24px' }}>
            <h1 style={{ marginBottom: '8px' }}>Month {draw.month_number} Lucky Draw</h1>
            <p style={{ color: '#6b7280' }}>Chit Fund #{draw.chit_fund_id}</p>
          </div>

          <div style={{ background: '#fef3c7', border: '2px solid #fbbf24', borderRadius: '12px', padding: '20px', marginBottom: '24px' }}>
            <div style={{ fontSize: '14px', color: '#92400e', marginBottom: '8px' }}>Total Pool Amount</div>
            <div style={{ fontSize: '48px', fontWeight: '900', color: '#f59e0b' }}>
              ?{parseFloat(draw.total_pool).toLocaleString()}
            </div>
          </div>

          {draw.status === 'pending' && isAdmin() && (
            <button
              onClick={handleExecuteDraw}
              disabled={executing}
              className="btn btn-primary"
              style={{ width: '100%' }}
            >
              {executing ? (
                'Executing Draw...'
              ) : (
                <>
                  <Sparkles size={18} style={{ display: 'inline', marginRight: '8px' }} />
                  Execute Lucky Draw
                </>
              )}
            </button>
          )}

          {draw.status === 'completed' && (
            <div style={{ background: '#d1fae5', border: '2px solid #10b981', borderRadius: '12px', padding: '20px' }}>
              <div style={{ fontSize: '14px', color: '#065f46', marginBottom: '8px', fontWeight: '600' }}>
                <Award size={16} style={{ display: 'inline', marginRight: '6px' }} />
                Winner Selected
              </div>
              <div style={{ fontSize: '16px', color: '#065f46', marginBottom: '8px' }}>
                User #{draw.winner_user_id}
              </div>
              <div style={{ fontSize: '20px', fontWeight: '700', color: '#10b981' }}>
                Prize: ?{parseFloat(draw.prize_amount).toLocaleString()}
              </div>
            </div>
          )}
        </div>

        <div className="card">
          <h2 style={{ marginBottom: '20px' }}>
            <Users size={24} style={{ display: 'inline', marginRight: '8px' }} />
            Participants ({participants.length})
          </h2>

          {participants.length === 0 ? (
            <p style={{ color: '#9ca3af', textAlign: 'center', padding: '40px' }}>
              Participants will be added when draw is executed
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {participants.map((participant) => (
                <div
                  key={participant.id}
                  style={{
                    padding: '16px',
                    background: draw.winner_member_id === participant.member_id ? '#d1fae5' : '#f9fafb',
                    border: draw.winner_member_id === participant.member_id ? '2px solid #10b981' : 'none',
                    borderRadius: '12px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontWeight: '600' }}>
                        User #{participant.user_id}
                        {draw.winner_member_id === participant.member_id && (
                          <span style={{ marginLeft: '8px', fontSize: '12px', padding: '4px 8px', background: '#10b981', color: 'white', borderRadius: '12px' }}>
                            Winner
                          </span>
                        )}
                      </div>
                      <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '4px' }}>
                        Member ID: {participant.member_id}
                      </div>
                    </div>
                    <div style={{ fontSize: '24px', fontWeight: '700', color: draw.winner_member_id === participant.member_id ? '#10b981' : '#667eea' }}>
                      #{participant.ticket_number}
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

export default DrawDetail