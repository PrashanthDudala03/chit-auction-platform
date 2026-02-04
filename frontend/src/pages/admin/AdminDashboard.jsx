import React from 'react'
import { BarChart } from 'lucide-react'

const AdminDashboard = () => {
  return (
    <div className="container">
      <h1 style={{ color: 'white', marginBottom: '32px', fontSize: '36px', fontWeight: '800' }}>
        <BarChart size={36} style={{ display: 'inline', marginRight: '12px' }} />
        Admin Dashboard
      </h1>
      <div className="card">
        <h2>Advanced Analytics - Coming Soon</h2>
      </div>
    </div>
  )
}

export default AdminDashboard
