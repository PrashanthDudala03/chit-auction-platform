import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { User, Mail, Phone, Shield, Edit2, Save, X, Camera, Lock, Bell, MapPin, Calendar, Check, Award, Users, Gavel } from 'lucide-react'

const Profile = () => {
  const { user, isAdmin } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [activeTab, setActiveTab] = useState('profile')
  const [formData, setFormData] = useState({
    username: user?.username || 'admin',
    email: user?.email || 'admin@chit.com',
    phone: '9876543210',
    first_name: 'Admin',
    last_name: 'User',
    address: '123 Main Street, City',
    kyc_verified: true
  })

  const handleSave = () => {
    setIsEditing(false)
  }

  const stats = [
    { label: 'Total Chits', value: '8', icon: Users, color: '#667eea' },
    { label: 'Active Bids', value: '12', icon: Gavel, color: '#10b981' },
    { label: 'Total Invested', value: '?5.2L', icon: Award, color: '#f59e0b' },
    { label: 'Member Since', value: 'Jan 2026', icon: Calendar, color: '#8b5cf6' }
  ]

  const participationHistory = [
    { name: 'Gold Chit - 10 Lakhs', type: 'lucky_draw', status: 'active', won: false, paid: '?25,000' },
    { name: 'Silver Chit - 2 Lakhs', type: 'auction', status: 'active', won: true, paid: '?24,000', received: '?1,80,000' },
    { name: 'Business Chit - 5 Lakhs', type: 'lucky_draw', status: 'active', won: false, paid: '?15,000' },
    { name: 'Education Fund - 3 Lakhs', type: 'auction', status: 'completed', won: false, paid: '?60,000' }
  ]

  return (
    <div className="container">
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ color: 'white', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '36px', fontWeight: '800' }}>
          <User size={36} />
          My Profile
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px' }}>
          Manage your personal information and track participation
        </p>
      </div>

      {/* Profile Header Card */}
      <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '40px', borderRadius: '16px', marginBottom: '32px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '200px', height: '200px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
        <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: '24px' }}>
          <div style={{ position: 'relative' }}>
            <div style={{
              width: '120px',
              height: '120px',
              borderRadius: '50%',
              background: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '48px',
              fontWeight: '800',
              color: '#667eea',
              boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
            }}>
              {formData.first_name?.charAt(0)}{formData.last_name?.charAt(0)}
            </div>
            <button style={{ 
              position: 'absolute', 
              bottom: '0', 
              right: '0', 
              width: '40px', 
              height: '40px', 
              borderRadius: '50%', 
              background: 'white', 
              border: '3px solid #667eea',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
            }}>
              <Camera size={20} color="#667eea" />
            </button>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <h2 style={{ color: 'white', fontSize: '32px', fontWeight: '700' }}>
                {formData.first_name} {formData.last_name}
              </h2>
              {isAdmin() && (
                <span style={{ padding: '6px 14px', background: 'rgba(251, 191, 36, 0.2)', backdropFilter: 'blur(10px)', color: '#fbbf24', borderRadius: '20px', fontSize: '14px', fontWeight: '700', border: '1px solid rgba(251, 191, 36, 0.3)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Shield size={16} />
                  ADMIN
                </span>
              )}
              {formData.kyc_verified && (
                <span style={{ padding: '6px 14px', background: 'rgba(16, 185, 129, 0.2)', backdropFilter: 'blur(10px)', color: '#10b981', borderRadius: '20px', fontSize: '14px', fontWeight: '700', border: '1px solid rgba(16, 185, 129, 0.3)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Check size={16} />
                  VERIFIED
                </span>
              )}
            </div>
            <div style={{ color: 'rgba(255,255,255,0.9)', fontSize: '16px', marginBottom: '16px' }}>
              <Mail size={16} style={{ display: 'inline', marginRight: '8px' }} />
              {formData.email}
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button 
                onClick={() => setIsEditing(!isEditing)}
                style={{ padding: '10px 20px', background: 'white', color: '#667eea', border: 'none', borderRadius: '10px', fontSize: '14px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <Edit2 size={16} />
                Edit Profile
              </button>
              <button style={{ padding: '10px 20px', background: 'rgba(255,255,255,0.2)', color: 'white', border: '1px solid rgba(255,255,255,0.3)', borderRadius: '10px', fontSize: '14px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Lock size={16} />
                Change Password
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '32px' }}>
        {stats.map((stat, index) => (
          <div key={index} className="card" style={{ background: 'white', border: '2px solid #e5e7eb', textAlign: 'center' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '12px', background: "${stat.color + '20'}", display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
              <stat.icon size={28} color={stat.color} />
            </div>
            <div style={{ fontSize: '24px', fontWeight: '800', color: '#1f2937', marginBottom: '4px' }}>
              {stat.value}
            </div>
            <div style={{ fontSize: '13px', color: '#6b7280', fontWeight: '600' }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', gap: '8px', borderBottom: '2px solid #e5e7eb' }}>
          <button
            onClick={() => setActiveTab('profile')}
            style={{
              padding: '12px 24px',
              background: activeTab === 'profile' ? 'white' : 'transparent',
              color: activeTab === 'profile' ? '#667eea' : '#6b7280',
              border: 'none',
              borderBottom: activeTab === 'profile' ? '3px solid #667eea' : 'none',
              fontWeight: '700',
              fontSize: '15px',
              cursor: 'pointer',
              borderRadius: '8px 8px 0 0'
            }}
          >
            Profile Details
          </button>
          <button
            onClick={() => setActiveTab('participation')}
            style={{
              padding: '12px 24px',
              background: activeTab === 'participation' ? 'white' : 'transparent',
              color: activeTab === 'participation' ? '#667eea' : '#6b7280',
              border: 'none',
              borderBottom: activeTab === 'participation' ? '3px solid #667eea' : 'none',
              fontWeight: '700',
              fontSize: '15px',
              cursor: 'pointer',
              borderRadius: '8px 8px 0 0'
            }}
          >
            My Participation
          </button>
          <button
            onClick={() => setActiveTab('security')}
            style={{
              padding: '12px 24px',
              background: activeTab === 'security' ? 'white' : 'transparent',
              color: activeTab === 'security' ? '#667eea' : '#6b7280',
              border: 'none',
              borderBottom: activeTab === 'security' ? '3px solid #667eea' : 'none',
              fontWeight: '700',
              fontSize: '15px',
              cursor: 'pointer',
              borderRadius: '8px 8px 0 0'
            }}
          >
            Security
          </button>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'profile' && (
        <div className="card" style={{ background: 'white' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: '700' }}>Personal Information</h2>
            {!isEditing ? (
              <button 
                onClick={() => setIsEditing(true)}
                style={{ padding: '8px 16px', background: '#667eea', color: 'white', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                <Edit2 size={16} />
                Edit
              </button>
            ) : (
              <div style={{ display: 'flex', gap: '8px' }}>
                <button 
                  onClick={handleSave}
                  style={{ padding: '8px 16px', background: '#10b981', color: 'white', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <Save size={16} />
                  Save
                </button>
                <button 
                  onClick={() => setIsEditing(false)}
                  style={{ padding: '8px 16px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <X size={16} />
                  Cancel
                </button>
              </div>
            )}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
                First Name
              </label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: isEditing ? 'white' : '#f9fafb', border: '2px solid #e5e7eb', borderRadius: '8px' }}>
                <User size={20} color="#9ca3af" />
                <input
                  type="text"
                  value={formData.first_name}
                  onChange={(e) => setFormData({...formData, first_name: e.target.value})}
                  disabled={!isEditing}
                  style={{ flex: 1, border: 'none', background: 'transparent', outline: 'none', fontSize: '15px', fontWeight: '500' }}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
                Last Name
              </label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: isEditing ? 'white' : '#f9fafb', border: '2px solid #e5e7eb', borderRadius: '8px' }}>
                <User size={20} color="#9ca3af" />
                <input
                  type="text"
                  value={formData.last_name}
                  onChange={(e) => setFormData({...formData, last_name: e.target.value})}
                  disabled={!isEditing}
                  style={{ flex: 1, border: 'none', background: 'transparent', outline: 'none', fontSize: '15px', fontWeight: '500' }}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
                Email Address
              </label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: '#f9fafb', border: '2px solid #e5e7eb', borderRadius: '8px' }}>
                <Mail size={20} color="#9ca3af" />
                <input
                  type="email"
                  value={formData.email}
                  disabled
                  style={{ flex: 1, border: 'none', background: 'transparent', outline: 'none', fontSize: '15px', fontWeight: '500', color: '#6b7280' }}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
                Phone Number
              </label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: isEditing ? 'white' : '#f9fafb', border: '2px solid #e5e7eb', borderRadius: '8px' }}>
                <Phone size={20} color="#9ca3af" />
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  disabled={!isEditing}
                  style={{ flex: 1, border: 'none', background: 'transparent', outline: 'none', fontSize: '15px', fontWeight: '500' }}
                />
              </div>
            </div>

            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
                Address
              </label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: isEditing ? 'white' : '#f9fafb', border: '2px solid #e5e7eb', borderRadius: '8px' }}>
                <MapPin size={20} color="#9ca3af" />
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  disabled={!isEditing}
                  style={{ flex: 1, border: 'none', background: 'transparent', outline: 'none', fontSize: '15px', fontWeight: '500' }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'participation' && (
        <div className="card" style={{ background: 'white' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '24px' }}>My Chit Participation History</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {participationHistory.map((chit, index) => (
              <div key={index} style={{ padding: '20px', background: '#f9fafb', borderRadius: '12px', border: '2px solid #e5e7eb' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#1f2937', marginBottom: '6px' }}>
                      {chit.name}
                    </h3>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <span style={{ padding: '4px 10px', background: chit.type === 'lucky_draw' ? '#f3e8ff' : '#fef3c7', color: chit.type === 'lucky_draw' ? '#8b5cf6' : '#f59e0b', borderRadius: '12px', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase' }}>
                        {chit.type === 'lucky_draw' ? 'Lucky Draw' : 'Auction'}
                      </span>
                      <span style={{ padding: '4px 10px', background: chit.status === 'active' ? '#d1fae5' : '#e5e7eb', color: chit.status === 'active' ? '#065f46' : '#374151', borderRadius: '12px', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase' }}>
                        {chit.status}
                      </span>
                      {chit.won && (
                        <span style={{ padding: '4px 10px', background: '#d1fae5', color: '#065f46', borderRadius: '12px', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Award size={12} />
                          WON
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: chit.won ? 'repeat(2, 1fr)' : '1fr', gap: '16px', paddingTop: '12px', borderTop: '1px solid #e5e7eb' }}>
                  <div>
                    <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px', fontWeight: '600' }}>Total Paid</div>
                    <div style={{ fontSize: '20px', fontWeight: '800', color: '#ef4444' }}>
                      {chit.paid}
                    </div>
                  </div>
                  {chit.won && chit.received && (
                    <div>
                      <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px', fontWeight: '600' }}>Received</div>
                      <div style={{ fontSize: '20px', fontWeight: '800', color: '#10b981' }}>
                        {chit.received}
                      </div>
                    </div>
                  )}
                </div>
                {chit.won && (
                  <div style={{ marginTop: '12px', padding: '10px', background: '#d1fae5', borderRadius: '8px', fontSize: '13px', color: '#065f46', fontWeight: '600' }}>
                    ? Still paying monthly installments until chit ends
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'security' && (
        <div className="card" style={{ background: 'white' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '24px' }}>Security Settings</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ padding: '20px', background: '#f9fafb', borderRadius: '12px', border: '1px solid #e5e7eb' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '4px' }}>Password</h3>
                  <p style={{ fontSize: '14px', color: '#6b7280' }}>Last changed 30 days ago</p>
                </div>
                <button style={{ padding: '10px 20px', background: '#667eea', color: 'white', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>
                  Change Password
                </button>
              </div>
            </div>

            <div style={{ padding: '20px', background: '#f9fafb', borderRadius: '12px', border: '1px solid #e5e7eb' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '4px' }}>Two-Factor Authentication</h3>
                  <p style={{ fontSize: '14px', color: '#6b7280' }}>Add an extra layer of security</p>
                </div>
                <button style={{ padding: '10px 20px', background: '#10b981', color: 'white', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>
                  Enable
                </button>
              </div>
            </div>

            <div style={{ padding: '20px', background: formData.kyc_verified ? '#d1fae5' : '#fef3c7', borderRadius: '12px', border: '1px solid #e5e7eb'  }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '4px', color: formData.kyc_verified ? '#065f46' : '#78350f' }}>
                    KYC Verification
                  </h3>
                  <p style={{ fontSize: '14px', color: formData.kyc_verified ? '#059669' : '#92400e' }}>
                    {formData.kyc_verified ? 'Your account is verified' : 'Verify your identity to unlock all features'}
                  </p>
                </div>
                {formData.kyc_verified ? (
                  <Check size={32} color="#10b981" />
                ) : (
                  <button style={{ padding: '10px 20px', background: '#f59e0b', color: 'white', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>
                    Verify Now
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Profile