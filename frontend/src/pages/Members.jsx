import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { Users, Search, UserPlus, Trash2, Edit, UserCheck, UserX, Save, X } from 'lucide-react'

const Members = () => {
  const { isAdmin } = useAuth()
  const [members, setMembers] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [loading, setLoading] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [editForm, setEditForm] = useState({})
  const [showAddModal, setShowAddModal] = useState(false)
  const [newMember, setNewMember] = useState({
    name: '',
    email: '',
    phone: '',
    status: 'active'
  })

  useEffect(() => {
    loadMembers()
  }, [])

  const loadMembers = async () => {
    setLoading(true)
    try {
      // TODO: Replace with actual API call
      const mockData = [
        { id: 1, name: 'John Doe', email: 'john@example.com', phone: '9876543210', activeChits: 3, totalInvested: 150000, status: 'active', joinedDate: '2025-01-15' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '9876543211', activeChits: 2, totalInvested: 100000, status: 'active', joinedDate: '2025-01-20' },
      ]
      setMembers(mockData)
    } catch (err) {
      console.error('Failed to load members:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (member) => {
    setEditingId(member.id)
    setEditForm({ ...member })
  }

  const handleSave = async (id) => {
    try {
      // TODO: Call update API
      setMembers(members.map(m => m.id === id ? editForm : m))
      setEditingId(null)
      alert('Member updated successfully')
    } catch (err) {
      alert('Failed to update member')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this member? This cannot be undone.')) return
    try {
      // TODO: Call delete API
      setMembers(members.filter(m => m.id !== id))
      alert('Member deleted successfully')
    } catch (err) {
      alert('Failed to delete member')
    }
  }

  const handleAddMember = async (e) => {
    e.preventDefault()
    try {
      // TODO: Call create API
      const id = Math.max(...members.map(m => m.id)) + 1
      setMembers([...members, { ...newMember, id, activeChits: 0, totalInvested: 0, joinedDate: new Date().toISOString().split('T')[0] }])
      setShowAddModal(false)
      setNewMember({ name: '', email: '', phone: '', status: 'active' })
      alert('Member added successfully')
    } catch (err) {
      alert('Failed to add member')
    }
  }

  const filteredMembers = members.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          m.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === 'all' || m.status === filterStatus
    return matchesSearch && matchesFilter
  })

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <h1 style={{ color: 'white', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Users size={36} />
          Member Management
        </h1>
        {isAdmin() && (
          <button
            onClick={() => setShowAddModal(true)}
            className="btn btn-primary"
            style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <UserPlus size={20} />
            Add Member
          </button>
        )}
      </div>

      <div className="card" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <Search size={20} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
            <input
              type="text"
              placeholder="Search members..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ width: '100%', padding: '12px 12px 12px 46px', border: '2px solid #e5e7eb', borderRadius: '8px' }}
            />
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            {['all', 'active', 'inactive'].map(status => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                style={{
                  padding: '10px 20px',
                  background: filterStatus === status ? '#667eea' : 'transparent',
                  color: filterStatus === status ? 'white' : '#6b7280',
                  border: '2px solid ' + (filterStatus === status ? '#667eea' : '#e5e7eb'),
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
      </div>

      <div className="card">
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
              <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600' }}>Name</th>
              <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600' }}>Email</th>
              <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600' }}>Phone</th>
              <th style={{ padding: '12px', textAlign: 'center', fontWeight: '600' }}>Active Chits</th>
              <th style={{ padding: '12px', textAlign: 'center', fontWeight: '600' }}>Status</th>
              {isAdmin() && <th style={{ padding: '12px', textAlign: 'center', fontWeight: '600' }}>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filteredMembers.map((member) => (
              <tr key={member.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '12px' }}>
                  {editingId === member.id ? (
                    <input
                      value={editForm.name}
                      onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                      style={{ padding: '6px', border: '1px solid #e5e7eb', borderRadius: '4px', width: '100%' }}
                    />
                  ) : (
                    member.name
                  )}
                </td>
                <td style={{ padding: '12px' }}>
                  {editingId === member.id ? (
                    <input
                      value={editForm.email}
                      onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                      style={{ padding: '6px', border: '1px solid #e5e7eb', borderRadius: '4px', width: '100%' }}
                    />
                  ) : (
                    member.email
                  )}
                </td>
                <td style={{ padding: '12px' }}>
                  {editingId === member.id ? (
                    <input
                      value={editForm.phone}
                      onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                      style={{ padding: '6px', border: '1px solid #e5e7eb', borderRadius: '4px', width: '100%' }}
                    />
                  ) : (
                    member.phone
                  )}
                </td>
                <td style={{ padding: '12px', textAlign: 'center' }}>{member.activeChits}</td>
                <td style={{ padding: '12px', textAlign: 'center' }}>
                  <span className="badge" style={{ background: member.status === 'active' ? '#10b981' : '#6b7280', color: 'white' }}>
                    {member.status}
                  </span>
                </td>
                {isAdmin() && (
                  <td style={{ padding: '12px', textAlign: 'center' }}>
                    {editingId === member.id ? (
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                        <button
                          onClick={() => handleSave(member.id)}
                          style={{ padding: '6px 10px', background: '#10b981', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
                        >
                          <Save size={16} />
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          style={{ padding: '6px 10px', background: '#6b7280', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                        <button
                          onClick={() => handleEdit(member)}
                          style={{ padding: '6px 10px', background: '#dbeafe', color: '#1e40af', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(member.id)}
                          style={{ padding: '6px 10px', background: '#fee2e2', color: '#ef4444', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Member Modal */}
      {showAddModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }} onClick={() => setShowAddModal(false)}>
          <div className="card" style={{ maxWidth: '500px', width: '100%', margin: '20px' }} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ marginBottom: '20px' }}>Add New Member</h2>
            <form onSubmit={handleAddMember}>
              <div className="input-group">
                <label>Name</label>
                <input
                  type="text"
                  value={newMember.name}
                  onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                  required
                />
              </div>
              <div className="input-group">
                <label>Email</label>
                <input
                  type="email"
                  value={newMember.email}
                  onChange={(e) => setNewMember({ ...newMember, email: e.target.value })}
                  required
                />
              </div>
              <div className="input-group">
                <label>Phone</label>
                <input
                  type="tel"
                  value={newMember.phone}
                  onChange={(e) => setNewMember({ ...newMember, phone: e.target.value })}
                  required
                />
              </div>
              <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Add Member</button>
                <button type="button" onClick={() => setShowAddModal(false)} className="btn btn-secondary" style={{ flex: 1 }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Members