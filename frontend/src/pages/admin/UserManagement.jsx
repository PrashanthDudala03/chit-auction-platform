import React from 'react'
import { Users } from 'lucide-react'

const UserManagement = () => {
  return (
    <div className="container">
      <h1 style={{ color: 'white', marginBottom: '32px', fontSize: '36px', fontWeight: '800' }}>
        <Users size={36} style={{ display: 'inline', marginRight: '12px' }} />
        User Management
      </h1>
      <div className="card">
        <h2>User Management Interface - Coming Soon</h2>
      </div>
    </div>
  )
}

export default UserManagement
