import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const PublicRoute = ({ children }) => {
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

  // If authenticated, redirect to dashboard
  if (isAuthenticated()) {
    console.log('PublicRoute: User already authenticated, redirecting to /dashboard')
    return <Navigate to="/dashboard" replace />
  }

  // User is not authenticated, show public content (login/register)
  console.log('PublicRoute: User not authenticated, showing public page')
  return children
}

export default PublicRoute