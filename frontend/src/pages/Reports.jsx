import React, { useState } from 'react'
import { FileText, Download, Calendar, TrendingUp, DollarSign, Users, Award } from 'lucide-react'

const Reports = () => {
  const [dateRange, setDateRange] = useState('this-month')
  const [reportType, setReportType] = useState('summary')

  const downloadReport = (format) => {
    alert(`Downloading ${reportType} report in ${format.toUpperCase()} format...`)
  }

  return (
    <div className="container">
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ color: 'white', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <FileText size={36} />
          Reports & Analytics
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px' }}>
          View detailed reports and download statements
        </p>
      </div>

      {/* Filters */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', marginBottom: '32px' }}>
        <div className="card" style={{ background: 'white' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>Report Type</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
            {['summary', 'transactions', 'chits', 'auctions', 'members', 'payments'].map((type) => (
              <button
                key={type}
                onClick={() => setReportType(type)}
                style={{
                  padding: '12px',
                  background: reportType === type ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#f9fafb',
                  color: reportType === type ? 'white' : '#6b7280',
                  border: '2px solid #e5e7eb',
                  borderRadius: '10px',
                  fontWeight: '600',
                  fontSize: '14px',
                  cursor: 'pointer',
                  textTransform: 'capitalize'
                }}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="card" style={{ background: 'white' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>Date Range</h3>
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            style={{ width: '100%', padding: '12px', border: '2px solid #e5e7eb', borderRadius: '10px', fontSize: '14px', fontWeight: '500' }}
          >
            <option value="today">Today</option>
            <option value="this-week">This Week</option>
            <option value="this-month">This Month</option>
            <option value="last-month">Last Month</option>
            <option value="this-year">This Year</option>
            <option value="custom">Custom Range</option>
          </select>
        </div>
      </div>

      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '32px' }}>
        {[
          { label: 'Total Chits', value: '12', change: '+2', icon: Award, color: '#667eea' },
          { label: 'Active Members', value: '98', change: '+5', icon: Users, color: '#10b981' },
          { label: 'Total Amount', value: '₹52.3L', change: '+8.2%', icon: DollarSign, color: '#f59e0b' },
          { label: 'Completed', value: '156', change: '+12', icon: TrendingUp, color: '#8b5cf6' }
        ].map((stat, idx) => (
          <div key={idx} className="card" style={{ background: 'white', border: '2px solid #e5e7eb' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: `${stat.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <stat.icon size={24} color={stat.color} />
              </div>
              <span style={{ padding: '4px 10px', background: '#d1fae5', color: '#065f46', borderRadius: '12px', fontSize: '12px', fontWeight: '700', height: 'fit-content' }}>
                {stat.change}
              </span>
            </div>
            <div style={{ fontSize: '28px', fontWeight: '800', color: '#1f2937', marginBottom: '4px' }}>
              {stat.value}
            </div>
            <div style={{ fontSize: '13px', color: '#6b7280', fontWeight: '600' }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Download Section */}
      <div className="card" style={{ background: 'white', marginBottom: '24px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '16px' }}>Download Reports</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
          {['pdf', 'excel', 'csv'].map((format) => (
            <button
              key={format}
              onClick={() => downloadReport(format)}
              style={{
                padding: '16px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                fontSize: '15px',
                fontWeight: '700',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px'
              }}
            >
              <Download size={20} />
              Download {format.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card" style={{ background: 'white' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '24px' }}>Recent Activity</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {[
            { type: 'Chit Started', desc: 'Gold Chit - 10 Lakhs started with 20 members', time: '2 hours ago', color: '#10b981' },
            { type: 'Auction Completed', desc: 'Silver Chit auction won by Member #45', time: '5 hours ago', color: '#667eea' },
            { type: 'Payment Recorded', desc: 'Member #23 paid ₹5,000 for Business Chit', time: '1 day ago', color: '#f59e0b' },
            { type: 'Lucky Draw', desc: 'Quick Cash lucky draw winner: Member #12', time: '2 days ago', color: '#8b5cf6' },
            { type: 'Member Joined', desc: 'New member added to Education Fund', time: '3 days ago', color: '#06b6d4' }
          ].map((activity, idx) => (
            <div key={idx} style={{ padding: '16px', background: '#f9fafb', borderRadius: '12px', border: '1px solid #e5e7eb', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: `${activity.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: activity.color }} />
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#1f2937', marginBottom: '4px' }}>{activity.type}</h3>
                <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>{activity.desc}</p>
                <span style={{ fontSize: '12px', color: '#9ca3af' }}>{activity.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Reports
