import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Chits from './pages/Chits'
import ChitDetail from './pages/ChitDetail'
import Auctions from './pages/Auctions'
import AuctionDetail from './pages/AuctionDetail'
import LuckyDraws from './pages/LuckyDraws'
import DrawDetail from './pages/DrawDetail'
import Members from './pages/Members'
import Wallet from './pages/Wallet'
import Profile from './pages/Profile'
import Reports from './pages/Reports'

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Routes */}
          <Route path="/" element={
            <ProtectedRoute>
              <>
                <Navbar />
                <Dashboard />
              </>
            </ProtectedRoute>
          } />

          <Route path="/dashboard" element={
            <ProtectedRoute>
              <>
                <Navbar />
                <Dashboard />
              </>
            </ProtectedRoute>
          } />

          <Route path="/chits" element={
            <ProtectedRoute>
              <>
                <Navbar />
                <Chits />
              </>
            </ProtectedRoute>
          } />

          <Route path="/chits/:id" element={
            <ProtectedRoute>
              <>
                <Navbar />
                <ChitDetail />
              </>
            </ProtectedRoute>
          } />

          <Route path="/auctions" element={
            <ProtectedRoute>
              <>
                <Navbar />
                <Auctions />
              </>
            </ProtectedRoute>
          } />

          <Route path="/auctions/:id" element={
            <ProtectedRoute>
              <>
                <Navbar />
                <AuctionDetail />
              </>
            </ProtectedRoute>
          } />

          <Route path="/lucky-draws" element={
            <ProtectedRoute>
              <>
                <Navbar />
                <LuckyDraws />
              </>
            </ProtectedRoute>
          } />

          <Route path="/lucky-draws/:id" element={
            <ProtectedRoute>
              <>
                <Navbar />
                <DrawDetail />
              </>
            </ProtectedRoute>
          } />

          <Route path="/members" element={
            <ProtectedRoute>
              <>
                <Navbar />
                <Members />
              </>
            </ProtectedRoute>
          } />

          <Route path="/wallet" element={
            <ProtectedRoute>
              <>
                <Navbar />
                <Wallet />
              </>
            </ProtectedRoute>
          } />

          <Route path="/profile" element={
            <ProtectedRoute>
              <>
                <Navbar />
                <Profile />
              </>
            </ProtectedRoute>
          } />

          <Route path="/reports" element={
            <ProtectedRoute>
              <>
                <Navbar />
                <Reports />
              </>
            </ProtectedRoute>
          } />

          {/* Catch-all - redirect to dashboard */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App