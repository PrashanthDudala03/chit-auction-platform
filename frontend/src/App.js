import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import ChitList from './components/ChitList'
import CreditScoreDashboard from './components/CreditScoreDashboard'
import Leaderboard from './components/Leaderboard'
import ReportsDashboard from './components/ReportsDashboard'
import './App.css'

function App() {
  // For demo purposes, using userId = 1
  // In production, this would come from authentication
  const currentUserId = 1

  return (
    <Router>
      <div className="App">
        <nav className="app-nav">
          <div className="nav-brand">
            <h2>?? Chit Auction Platform</h2>
          </div>
          <div className="nav-links">
            <Link to="/" className="nav-link">?? Home</Link>
            <Link to="/credit-score" className="nav-link">? Credit Score</Link>
            <Link to="/leaderboard" className="nav-link">?? Leaderboard</Link>
            <Link to="/reports" className="nav-link">?? Reports</Link>
          </div>
        </nav>

        <div className="app-content">
          <Routes>
            <Route path="/" element={<ChitList />} />
            <Route 
              path="/credit-score" 
              element={<CreditScoreDashboard userId={currentUserId} />} 
            />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/reports" element={<ReportsDashboard />} />
          </Routes>
        </div>
      </div>
    </Router>
  )
}

export default App