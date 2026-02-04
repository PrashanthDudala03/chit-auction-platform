import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth()

  // Show loading while checking auth
  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }}>
        <div style={{ color: 'white', fontSize: '24px', fontWeight: '700' }}>
          Loading...
        </div>
      </div>
    )
  }

  // If not authenticated, redirect to login
  if (!isAuthenticated()) {
    console.log('ProtectedRoute: User not authenticated, redirecting to /login')
    return <Navigate to="/login" replace />
  }

  // User is authenticated, show the protected content
  console.log('ProtectedRoute: User authenticated, showing protected content')
  return children
}

export default ProtectedRoute