import React, { useState, useEffect } from 'react'
import { Calendar, Clock, Plus, Play, Pause, Trash2, AlertCircle, CheckCircle } from 'lucide-react'

const ScheduleEvents = () => {
  const [events, setEvents] = useState([])
  const [showAddModal, setShowAddModal] = useState(false)
  const [formData, setFormData] = useState({
    chitId: '',
    eventType: 'auction',
    scheduledDate: '',
    scheduledTime: ''
  })

  useEffect(() => {
    loadEvents()
  }, [])

  const loadEvents = () => {
    // Mock data - replace with API
    setEvents([
      {
        id: 1,
        chitName: 'Gold Chit - 10 Lakhs',
        chitId: 1,
        eventType: 'auction',
        scheduledDateTime: '2026-02-01T10:00:00',
        status: 'scheduled',
        countdown: '2h 15m'
      },
      {
        id: 2,
        chitName: 'Silver Chit - 2 Lakhs',
        chitId: 2,
        eventType: 'lucky-draw',
        scheduledDateTime: '2026-02-05T14:00:00',
        status: 'scheduled',
        countdown: '5d 3h'
      },
      {
        id: 3,
        chitName: 'Business Chit - 5 Lakhs',
        chitId: 3,
        eventType: 'auction',
        scheduledDateTime: '2026-01-29T15:00:00',
        status: 'completed',
        countdown: null
      }
    ])
  }

  const handleAddEvent = (e) => {
    e.preventDefault()
    // Add event logic
    setShowAddModal(false)
    setFormData({ chitId: '', eventType: 'auction', scheduledDate: '', scheduledTime: '' })
  }

  const deleteEvent = (id) => {
    if (window.confirm('Are you sure you want to delete this scheduled event?')) {
      setEvents(events.filter(e => e.id !== id))
    }
  }

  const pauseEvent = (id) => {
    setEvents(events.map(e => e.id === id ? {...e, status: 'paused'} : e))
  }

  const resumeEvent = (id) => {
    setEvents(events.map(e => e.id === id ? {...e, status: 'scheduled'} : e))
  }

  return (
    <div className="container">
      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ color: 'white', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Calendar size={36} />
              Schedule Events
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px' }}>
              Manage auction and lucky draw timers
            </p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            style={{
              padding: '12px 24px',
              background: '#10b981',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              fontSize: '15px',
              fontWeight: '700',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <Plus size={20} />
            Schedule New Event
          </button>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '32px' }}>
        {[
          { label: 'Scheduled', value: events.filter(e => e.status === 'scheduled').length, color: '#f59e0b', icon: Clock },
          { label: 'Active Timers', value: events.filter(e => e.countdown).length, color: '#667eea', icon: Play },
          { label: 'Completed', value: events.filter(e => e.status === 'completed').length, color: '#10b981', icon: CheckCircle }
        ].map((stat, idx) => (
          <div key={idx} className="card" style={{ background: 'white', border: '2px solid #e5e7eb' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '8px', textTransform: 'uppercase', fontWeight: '600' }}>
                  {stat.label}
                </div>
                <div style={{ fontSize: '32px', fontWeight: '800', color: '#1f2937' }}>
                  {stat.value}
                </div>
              </div>
              <div style={{ width: '56px', height: '56px', borderRadius: '12px', background: `${stat.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <stat.icon size={28} color={stat.color} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Events List */}
      <div className="card" style={{ background: 'white' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '24px' }}>Scheduled Events</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {events.map((event) => (
            <div
              key={event.id}
              style={{
                padding: '20px',
                background: '#f9fafb',
                borderRadius: '12px',
                border: '2px solid #e5e7eb',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#1f2937' }}>{event.chitName}</h3>
                  <span style={{
                    padding: '4px 12px',
                    background: event.eventType === 'auction' ? '#dbeafe' : '#fef3c7',
                    color: event.eventType === 'auction' ? '#1e40af' : '#92400e',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: '700',
                    textTransform: 'uppercase'
                  }}>
                    {event.eventType}
                  </span>
                  {event.status === 'paused' && (
                    <span style={{ padding: '4px 12px', background: '#fee2e2', color: '#991b1b', borderRadius: '12px', fontSize: '12px', fontWeight: '700' }}>
                      PAUSED
                    </span>
                  )}
                </div>
                
                <div style={{ display: 'flex', gap: '24px', fontSize: '14px', color: '#6b7280' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Calendar size={16} />
                    {new Date(event.scheduledDateTime).toLocaleDateString()}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Clock size={16} />
                    {new Date(event.scheduledDateTime).toLocaleTimeString()}
                  </div>
                  {event.countdown && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#ef4444', fontWeight: '700' }}>
                      <AlertCircle size={16} />
                      Starts in {event.countdown}
                    </div>
                  )}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                {event.status === 'scheduled' ? (
                  <button
                    onClick={() => pauseEvent(event.id)}
                    style={{
                      padding: '10px 16px',
                      background: '#f59e0b',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      fontSize: '14px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    <Pause size={16} />
                    Pause
                  </button>
                ) : event.status === 'paused' ? (
                  <button
                    onClick={() => resumeEvent(event.id)}
                    style={{
                      padding: '10px 16px',
                      background: '#10b981',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      fontSize: '14px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    <Play size={16} />
                    Resume
                  </button>
                ) : null}
                
                {event.status !== 'completed' && (
                  <button
                    onClick={() => deleteEvent(event.id)}
                    style={{
                      padding: '10px 16px',
                      background: '#ef4444',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      fontSize: '14px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Event Modal */}
      {showAddModal && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.75)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px'
          }}
          onClick={() => setShowAddModal(false)}
        >
          <div
            className="card"
            style={{ maxWidth: '500px', width: '100%', background: 'white' }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{ marginBottom: '24px', fontSize: '24px', fontWeight: '700' }}>Schedule New Event</h2>
            
            <form onSubmit={handleAddEvent}>
              <div className="input-group">
                <label style={{ fontWeight: '600' }}>Select Chit</label>
                <select
                  value={formData.chitId}
                  onChange={(e) => setFormData({...formData, chitId: e.target.value})}
                  required
                  style={{ padding: '12px', border: '2px solid #e5e7eb', borderRadius: '10px', fontSize: '15px' }}
                >
                  <option value="">Choose a chit fund</option>
                  <option value="1">Gold Chit - 10 Lakhs</option>
                  <option value="2">Silver Chit - 2 Lakhs</option>
                  <option value="3">Business Chit - 5 Lakhs</option>
                </select>
              </div>

              <div className="input-group">
                <label style={{ fontWeight: '600' }}>Event Type</label>
                <select
                  value={formData.eventType}
                  onChange={(e) => setFormData({...formData, eventType: e.target.value})}
                  required
                  style={{ padding: '12px', border: '2px solid #e5e7eb', borderRadius: '10px', fontSize: '15px' }}
                >
                  <option value="auction">Auction</option>
                  <option value="lucky-draw">Lucky Draw</option>
                </select>
              </div>

              <div className="input-group">
                <label style={{ fontWeight: '600' }}>Date</label>
                <input
                  type="date"
                  value={formData.scheduledDate}
                  onChange={(e) => setFormData({...formData, scheduledDate: e.target.value})}
                  required
                  style={{ padding: '12px', border: '2px solid #e5e7eb', borderRadius: '10px', fontSize: '15px' }}
                />
              </div>

              <div className="input-group">
                <label style={{ fontWeight: '600' }}>Time</label>
                <input
                  type="time"
                  value={formData.scheduledTime}
                  onChange={(e) => setFormData({...formData, scheduledTime: e.target.value})}
                  required
                  style={{ padding: '12px', border: '2px solid #e5e7eb', borderRadius: '10px', fontSize: '15px' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
                <button
                  type="submit"
                  style={{
                    flex: 1,
                    padding: '14px',
                    background: '#10b981',
                    color: 'white',
                    border: 'none',
                    borderRadius: '10px',
                    fontSize: '16px',
                    fontWeight: '700',
                    cursor: 'pointer'
                  }}
                >
                  Schedule Event
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  style={{
                    flex: 1,
                    padding: '14px',
                    background: '#e5e7eb',
                    color: '#374151',
                    border: 'none',
                    borderRadius: '10px',
                    fontSize: '16px',
                    fontWeight: '700',
                    cursor: 'pointer'
                  }}
                >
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

export default ScheduleEvents
