import React, { useState, useEffect } from 'react'
import creditService from '../services/creditService'
import './CreditScoreDashboard.css'

function CreditScoreDashboard({ userId }) {
  const [creditData, setCreditData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [calculating, setCalculating] = useState(false)

  useEffect(() => {
    loadCreditScore()
  }, [userId])

  const loadCreditScore = async () => {
    try {
      setLoading(true)
      const data = await creditService.getScore(userId)
      setCreditData(data)
    } catch (error) {
      console.error('Failed to load credit score:', error)
    } finally {
      setLoading(false)
    }
  }

  const recalculateScore = async () => {
    try {
      setCalculating(true)
      const data = await creditService.calculateScore(userId)
      setCreditData(data)
    } catch (error) {
      console.error('Failed to calculate score:', error)
      alert('Failed to recalculate score')
    } finally {
      setCalculating(false)
    }
  }

  const getTierColor = (tier) => {
    const colors = {
      platinum: '#E5E4E2',
      gold: '#FFD700',
      silver: '#C0C0C0',
      bronze: '#CD7F32'
    }
    return colors[tier] || '#999'
  }

  const getTierBadge = (tier) => {
    const emojis = {
      platinum: '??',
      gold: '??',
      silver: '??',
      bronze: '??'
    }
    return emojis[tier] || '?'
  }

  if (loading) {
    return <div className="credit-score-loading">Loading credit score...</div>
  }

  if (!creditData || !creditData.score) {
    return (
      <div className="credit-score-empty">
        <h3>No Credit Score Yet</h3>
        <p>Join a chit fund and make payments to build your credit score!</p>
        <button onClick={recalculateScore} disabled={calculating}>
          {calculating ? 'Calculating...' : 'Calculate My Score'}
        </button>
      </div>
    )
  }

  const { score, credit_tier, payment_punctuality_score, participation_score, default_penalty } = creditData

  return (
    <div className="credit-score-dashboard">
      <div className="score-header">
        <h2>Your Credit Score</h2>
        <button 
          onClick={recalculateScore} 
          disabled={calculating}
          className="refresh-btn"
        >
          {calculating ? '?? Calculating...' : '?? Refresh Score'}
        </button>
      </div>

      <div className="score-main">
        <div className="score-circle" style={{ borderColor: getTierColor(credit_tier) }}>
          <div className="score-value">{score}</div>
          <div className="score-tier">
            {getTierBadge(credit_tier)} {credit_tier?.toUpperCase()}
          </div>
        </div>

        <div className="score-range">
          <div className="range-bar">
            <div 
              className="range-fill" 
              style={{ 
                width: \%,
                backgroundColor: getTierColor(credit_tier)
              }}
            ></div>
          </div>
          <div className="range-labels">
            <span>300</span>
            <span>450</span>
            <span>600</span>
            <span>750</span>
            <span>900</span>
          </div>
        </div>
      </div>

      <div className="score-breakdown">
        <h3>Score Breakdown</h3>
        
        <div className="breakdown-item">
          <div className="breakdown-header">
            <span>? Payment Punctuality</span>
            <span className="breakdown-score">+{payment_punctuality_score || 100}</span>
          </div>
          <div className="breakdown-bar">
            <div 
              className="breakdown-fill punctuality" 
              style={{ width: \% }}
            ></div>
          </div>
          <p className="breakdown-desc">How often you pay on time</p>
        </div>

        <div className="breakdown-item">
          <div className="breakdown-header">
            <span>?? Participation</span>
            <span className="breakdown-score">+{participation_score || 100}</span>
          </div>
          <div className="breakdown-bar">
            <div 
              className="breakdown-fill participation" 
              style={{ width: \% }}
            ></div>
          </div>
          <p className="breakdown-desc">Chits joined and payments made</p>
        </div>

        {default_penalty > 0 && (
          <div className="breakdown-item penalty">
            <div className="breakdown-header">
              <span>?? Penalties</span>
              <span className="breakdown-score">-{default_penalty}</span>
            </div>
            <div className="breakdown-bar">
              <div 
                className="breakdown-fill penalty-fill" 
                style={{ width: \% }}
              ></div>
            </div>
            <p className="breakdown-desc">Missed or late payments</p>
          </div>
        )}
      </div>

      <div className="score-tips">
        <h4>?? Tips to Improve Your Score</h4>
        <ul>
          {score < 600 && <li>Make all your monthly payments on time</li>}
          {participation_score < 150 && <li>Join more chit funds to increase participation</li>}
          {default_penalty > 0 && <li>Clear any pending payments to remove penalties</li>}
          {score >= 750 && <li>Great job! Keep up the excellent payment record ??</li>}
        </ul>
      </div>
    </div>
  )
}

export default CreditScoreDashboard