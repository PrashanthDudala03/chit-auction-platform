import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Users, DollarSign, Calendar, Trash2, CheckCircle, XCircle } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import chitService from '../services/chitService'

const ChitDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, isAdmin } = useAuth()
  const [chit, setChit] = useState(null)
  const [members, setMembers] = useState([])
  const [payments, setPayments] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [selectedMember, setSelectedMember] = useState(null)

  useEffect(() => {
    loadChitData()
  }, [id])

  const loadChitData = async () => {
    try {
      const [chitData, membersData, paymentsData] = await Promise.all([
        chitService.getById(id),
        chitService.getMembers(id),
        chitService.getPayments(id)
      ])
      
      setChit(chitData)
      setMembers(membersData)
      setPayments(paymentsData)
    } catch (error) {
      console.error('Failed to load chit:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleRemoveMember = async (memberId) => {
    if (!window.confirm('Remove this member?')) return
    
    try {
      await chitService.removeMember(id, memberId)
      await loadChitData()
    } catch (error) {
      alert('Failed to remove member')
    }
  }

  const handleRecordPayment = async (e) => {
    e.preventDefault()
    
    const formData = new FormData(e.target)
    const paymentData = {
      member_id: selectedMember.id,
      month_number: parseInt(formData.get('month_number')),
      amount_paid: parseFloat(formData.get('amount_paid')),
      payment_method: formData.get('payment_method')
    }
    
    try {
      await chitService.recordPayment(id, paymentData)
      setShowPaymentModal(false)
      await loadChitData()
    } catch (error) {
      alert('Failed to record payment')
    }
  }

  if (loading) return <div className="container"><h1 style={{color:'white'}}>Loading...</h1></div>
  if (!chit) return <div className="container"><div className="card">Chit not found</div></div>

  return (
    <div className="container">
      <button onClick={() => navigate('/chits')} className="btn btn-secondary" style={{ marginBottom: '24px' }}>
        <ArrowLeft size={18} style={{ display: 'inline', marginRight: '8px' }} />
        Back
      </button>

      <div className="card">
        <div style={{ marginBottom: '24px' }}>
          <h1 style={{ marginBottom: '8px' }}>{chit.name}</h1>
          <p style={{ color: '#6b7280' }}>{chit.type} • {chit.status_display}</p>
        </div>

        <div className="grid grid-3" style={{ marginBottom: '24px' }}>
          <div style={{ padding: '16px', background: '#f9fafb', borderRadius: '8px' }}>
            <DollarSign size={20} color="#667eea" style={{ marginBottom: '8px' }} />
            <div style={{ fontSize: '12px', color: '#6b7280' }}>Total Amount</div>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#667eea' }}>
              ?{parseFloat(chit.total_amount).toLocaleString()}
            </div>
          </div>

          <div style={{ padding: '16px', background: '#f9fafb', borderRadius: '8px' }}>
            <Calendar size={20} color="#10b981" style={{ marginBottom: '8px' }} />
            <div style={{ fontSize: '12px', color: '#6b7280' }}>Duration</div>
            <div style={{ fontSize: '24px', fontWeight: '700' }}>{chit.duration_months} months</div>
          </div>

          <div style={{ padding: '16px', background: '#f9fafb', borderRadius: '8px' }}>
            <Users size={20} color="#f59e0b" style={{ marginBottom: '8px' }} />
            <div style={{ fontSize: '12px', color: '#6b7280' }}>Members</div>
            <div style={{ fontSize: '24px', fontWeight: '700' }}>
              {chit.joined_members}/{chit.total_members}
            </div>
          </div>
        </div>

        <div style={{ borderBottom: '2px solid #e5e7eb', marginBottom: '24px' }}>
          <div style={{ display: 'flex', gap: '24px' }}>
            {['overview', 'members', 'payments'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '12px 16px',
                  background: 'none',
                  border: 'none',
                  borderBottom: activeTab === tab ? '3px solid #667eea' : 'none',
                  color: activeTab === tab ? '#667eea' : '#6b7280',
                  fontWeight: '700',
                  fontSize: '15px',
                  cursor: 'pointer'
                }}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {activeTab === 'overview' && (
          <div>
            <h3 style={{ marginBottom: '16px' }}>Chit Information</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: '#f9fafb', borderRadius: '8px' }}>
                <span style={{ color: '#6b7280' }}>Monthly Installment:</span>
                <strong>?{parseFloat(chit.monthly_installment).toLocaleString()}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: '#f9fafb', borderRadius: '8px' }}>
                <span style={{ color: '#6b7280' }}>Current Month:</span>
                <strong>{chit.current_month}/{chit.duration_months}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: '#f9fafb', borderRadius: '8px' }}>
                <span style={{ color: '#6b7280' }}>Commission:</span>
                <strong>{chit.commission_percentage}%</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: '#f9fafb', borderRadius: '8px' }}>
                <span style={{ color: '#6b7280' }}>Accumulated Surplus:</span>
                <strong>?{parseFloat(chit.accumulated_surplus).toLocaleString()}</strong>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'members' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3>Members ({members.length})</h3>
            </div>
            
            {members.length === 0 ? (
              <p style={{ color: '#9ca3af', textAlign: 'center', padding: '40px' }}>No members yet</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {members.map((member) => (
                  <div key={member.id} style={{ padding: '16px', background: '#f9fafb', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontWeight: '600' }}>User #{member.user_id}</div>
                      <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '4px' }}>
                        Joined: {new Date(member.joined_at).toLocaleDateString()}
                      </div>
                      {member.has_won && (
                        <div style={{ fontSize: '12px', color: '#10b981', marginTop: '4px', fontWeight: '600' }}>
                          <CheckCircle size={14} style={{ display: 'inline', marginRight: '4px' }} />
                          Won in Month {member.won_month}
                        </div>
                      )}
                      <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '4px' }}>
                        Payments Made: {member.payments_made}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {isAdmin() && (
                        <>
                          <button
                            onClick={() => {
                              setSelectedMember(member)
                              setShowPaymentModal(true)
                            }}
                            className="btn btn-primary"
                            style={{ padding: '8px 16px', fontSize: '13px' }}
                          >
                            Record Payment
                          </button>
                          <button
                            onClick={() => handleRemoveMember(member.id)}
                            className="btn btn-danger"
                            style={{ padding: '8px 12px' }}
                          >
                            <Trash2 size={16} />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'payments' && (
          <div>
            <h3 style={{ marginBottom: '16px' }}>Payment History</h3>
            
            {payments.length === 0 ? (
              <p style={{ color: '#9ca3af', textAlign: 'center', padding: '40px' }}>No payments recorded</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {payments.map((payment) => (
                  <div key={payment.id} style={{ padding: '16px', background: '#f9fafb', borderRadius: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <span style={{ fontWeight: '600' }}>Month {payment.month_number}</span>
                      <span style={{ fontSize: '18px', fontWeight: '700', color: '#10b981' }}>
                        ?{parseFloat(payment.amount_paid).toLocaleString()}
                      </span>
                    </div>
                    <div style={{ fontSize: '12px', color: '#6b7280' }}>
                      User #{payment.user_id} • {new Date(payment.payment_date).toLocaleDateString()} • {payment.payment_method}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {showPaymentModal && (
        <div className="modal-overlay" onClick={() => setShowPaymentModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ marginBottom: '24px' }}>Record Payment</h2>
            <form onSubmit={handleRecordPayment}>
              <div className="input-group">
                <label>Member</label>
                <input type="text" value={'User #' + selectedMember.user_id} disabled />
              </div>
              
              <div className="input-group">
                <label>Month Number</label>
                <input type="number" name="month_number" min="1" max={chit.duration_months} required />
              </div>
              
              <div className="input-group">
                <label>Amount Paid</label>
                <input type="number" name="amount_paid" step="0.01" defaultValue={chit.monthly_installment} required />
              </div>
              
              <div className="input-group">
                <label>Payment Method</label>
                <select name="payment_method" required>
                  <option value="cash">Cash</option>
                  <option value="online">Online Transfer</option>
                  <option value="upi">UPI</option>
                  <option value="cheque">Cheque</option>
                </select>
              </div>
              
              <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                  Record Payment
                </button>
                <button type="button" onClick={() => setShowPaymentModal(false)} className="btn btn-secondary" style={{ flex: 1 }}>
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

export default ChitDetail
