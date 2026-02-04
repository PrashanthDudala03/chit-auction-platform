import React from 'react'
import { Calendar } from 'lucide-react'

const Schedule = () => {
  return (
    <div className="container">
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
        <Calendar size={36} color="#667eea" />
        <h1 style={{ color: 'white' }}>Schedule Events</h1>
      </div>

      <div className="card" style={{ textAlign: 'center', padding: '60px' }}>
        <Calendar size={64} color="#d1d5db" style={{ margin: '0 auto 20px' }} />
        <h2 style={{ color: '#6b7280', marginBottom: '16px' }}>Event Scheduling</h2>
        <p style={{ color: '#9ca3af' }}>Schedule auctions and lucky draws for your chit funds</p>
      </div>
    </div>
  )
}

export default Schedule