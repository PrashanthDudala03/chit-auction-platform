import React, { useState, useEffect } from 'react'
import reportsService from '../services/reportsService'
import './ReportsDashboard.css'

function ReportsDashboard() {
  const [financialReport, setFinancialReport] = useState(null)
  const [memberReport, setMemberReport] = useState(null)
  const [chitReport, setChitReport] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('financial')

  useEffect(() => {
    loadReports()
  }, [])

  const loadReports = async () => {
    try {
      setLoading(true)
      const [financial, members, chits] = await Promise.all([
        reportsService.getFinancialReport(),
        reportsService.getMemberReport(),
        reportsService.getChitPerformance()
      ])
      setFinancialReport(financial)
      setMemberReport(members)
      setChitReport(chits)
    } catch (error) {
      console.error('Failed to load reports:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="reports-loading">Loading reports...</div>
  }

  return (
    <div className="reports-dashboard">
      <div className="reports-header">
        <h1>?? Admin Reports Dashboard</h1>
        <button onClick={loadReports} className="refresh-btn">
          ?? Refresh Data
        </button>
      </div>

      <div className="reports-tabs">
        <button 
          className={\	ab \\}
          onClick={() => setActiveTab('financial')}
        >
          ?? Financial
        </button>
        <button 
          className={\	ab \\}
          onClick={() => setActiveTab('members')}
        >
          ?? Members
        </button>
        <button 
          className={\	ab \\}
          onClick={() => setActiveTab('chits')}
        >
          ?? Chit Performance
        </button>
      </div>

      <div className="reports-content">
        {activeTab === 'financial' && financialReport && (
          <div className="financial-report">
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">??</div>
                <div className="stat-value">
                  ?{(financialReport.revenue_summary?.total_commission || 0).toLocaleString()}
                </div>
                <div className="stat-label">Total Commission</div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">??</div>
                <div className="stat-value">
                  ?{(financialReport.revenue_summary?.total_collected || 0).toLocaleString()}
                </div>
                <div className="stat-label">Total Collected</div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">??</div>
                <div className="stat-value">
                  {financialReport.revenue_summary?.total_chits || 0}
                </div>
                <div className="stat-label">Active Chits</div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">??</div>
                <div className="stat-value">
                  {financialReport.revenue_summary?.total_members || 0}
                </div>
                <div className="stat-label">Total Members</div>
              </div>
            </div>

            <div className="report-section">
              <h3>?? Outstanding Payments</h3>
              {financialReport.outstanding_payments?.length > 0 ? (
                <table className="report-table">
                  <thead>
                    <tr>
                      <th>Chit Name</th>
                      <th>User ID</th>
                      <th>Pending Months</th>
                      <th>Outstanding Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {financialReport.outstanding_payments.map((item, idx) => (
                      <tr key={idx}>
                        <td>{item.chit_name}</td>
                        <td>User #{item.user_id}</td>
                        <td className="warning">{item.pending_months}</td>
                        <td className="amount">?{item.outstanding_amount?.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="empty-message">No outstanding payments! ??</p>
              )}
            </div>
          </div>
        )}

        {activeTab === 'members' && memberReport && (
          <div className="member-report">
            <div className="stats-grid">
              {memberReport.member_status?.map((status, idx) => (
                <div key={idx} className="stat-card">
                  <div className="stat-icon">{status.is_active ? '?' : '?'}</div>
                  <div className="stat-value">{status.count}</div>
                  <div className="stat-label">{status.is_active ? 'Active' : 'Inactive'} Members</div>
                </div>
              ))}
            </div>

            <div className="report-section">
              <h3>?? Top Performers</h3>
              {memberReport.top_performers?.length > 0 ? (
                <table className="report-table">
                  <thead>
                    <tr>
                      <th>Rank</th>
                      <th>User ID</th>
                      <th>Payments Made</th>
                      <th>Total Paid</th>
                      <th>Credit Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    {memberReport.top_performers.map((member, idx) => (
                      <tr key={idx}>
                        <td>{idx + 1}</td>
                        <td>User #{member.user_id}</td>
                        <td>{member.payments_made}</td>
                        <td className="amount">?{member.total_paid?.toLocaleString()}</td>
                        <td className="score">{member.credit_score || 500}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="empty-message">No data available</p>
              )}
            </div>

            {memberReport.defaulters?.length > 0 && (
              <div className="report-section">
                <h3>?? Defaulters (3+ Missed Payments)</h3>
                <table className="report-table">
                  <thead>
                    <tr>
                      <th>User ID</th>
                      <th>Chit Name</th>
                      <th>Monthly Installment</th>
                      <th>Missed Months</th>
                    </tr>
                  </thead>
                  <tbody>
                    {memberReport.defaulters.map((defaulter, idx) => (
                      <tr key={idx} className="warning-row">
                        <td>User #{defaulter.user_id}</td>
                        <td>{defaulter.chit_name}</td>
                        <td className="amount">?{defaulter.monthly_installment}</td>
                        <td className="danger">{defaulter.missed_months}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'chits' && chitReport && (
          <div className="chit-report">
            <div className="report-section">
              <h3>?? Chit Fund Performance</h3>
              {chitReport.chit_performance?.length > 0 ? (
                <table className="report-table">
                  <thead>
                    <tr>
                      <th>Chit Name</th>
                      <th>Status</th>
                      <th>Fill Rate</th>
                      <th>Completion</th>
                      <th>Total Amount</th>
                      <th>Collected</th>
                    </tr>
                  </thead>
                  <tbody>
                    {chitReport.chit_performance.map((chit) => (
                      <tr key={chit.id}>
                        <td><strong>{chit.name}</strong></td>
                        <td>
                          <span className={\status-badge \\}>
                            {chit.status}
                          </span>
                        </td>
                        <td>
                          <div className="progress-bar">
                            <div 
                              className="progress-fill" 
                              style={{ width: \\%\ }}
                            ></div>
                          </div>
                          <span>{chit.fill_rate}%</span>
                        </td>
                        <td>{chit.completion_rate}%</td>
                        <td className="amount">?{chit.total_amount?.toLocaleString()}</td>
                        <td className="amount success">?{chit.collected_amount?.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="empty-message">No chit funds created yet</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ReportsDashboard