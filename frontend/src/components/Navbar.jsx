import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { LayoutDashboard, Wallet, Gavel, Users, UserCircle, LogOut, Menu, X, ChevronDown } from 'lucide-react'

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [adminDropdownOpen, setAdminDropdownOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const isActive = (path) => location.pathname === path

  const navLinks = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/chits', label: 'My Chits', icon: Wallet },
    { path: '/auctions', label: 'Auctions', icon: Gavel },
    { path: '/draws', label: 'Lucky Draws', icon: Users },
    { path: '/members', label: 'Members', icon: Users },
  ]

  return (
    <>
      <nav style={{
        background: 'white',
        boxShadow: '0 2px 12px rgba(0, 0, 0, 0.08)',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '0 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          minHeight: '64px',
          gap: '20px'
        }}>
          {/* Logo */}
          <Link to="/dashboard" style={{ textDecoration: 'none' }}>
            <h1 style={{
              fontSize: '24px',
              fontWeight: '900',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              margin: 0
            }}>
              ChitAuction
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <div style={{ 
            display: 'flex', 
            gap: '8px', 
            alignItems: 'center',
            flex: 1,
            justifyContent: 'center'
          }} className="desktop-nav">
            {navLinks.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                style={{
                  padding: '10px 18px',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  color: isActive(path) ? '#667eea' : '#6b7280',
                  background: isActive(path) ? '#ede9fe' : 'transparent',
                  fontWeight: '600',
                  fontSize: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 0.2s'
                }}
              >
                <Icon size={18} />
                {label}
              </Link>
            ))}
          </div>

          {/* Right side: Admin + Profile */}
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            {/* Admin Dropdown */}
            {isAdmin() && (
              <div style={{ position: 'relative' }}>
                <button
                  onClick={() => setAdminDropdownOpen(!adminDropdownOpen)}
                  className="btn btn-primary"
                  style={{
                    padding: '10px 16px',
                    fontSize: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  Admin
                  <ChevronDown size={16} />
                </button>

                {adminDropdownOpen && (
                  <>
                    <div 
                      style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        zIndex: 999
                      }}
                      onClick={() => setAdminDropdownOpen(false)}
                    />
                    <div style={{
                      position: 'absolute',
                      top: '100%',
                      right: 0,
                      marginTop: '8px',
                      background: 'white',
                      borderRadius: '12px',
                      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
                      minWidth: '200px',
                      overflow: 'hidden',
                      zIndex: 1000
                    }}>
                      <Link
                        to="/dashboard"
                        onClick={() => setAdminDropdownOpen(false)}
                        style={{
                          display: 'block',
                          padding: '12px 16px',
                          textDecoration: 'none',
                          color: '#374151',
                          fontSize: '14px',
                          fontWeight: '500',
                          borderBottom: '1px solid #f3f4f6'
                        }}
                      >
                        Dashboard
                      </Link>
                      <Link
                        to="/chits"
                        onClick={() => setAdminDropdownOpen(false)}
                        style={{
                          display: 'block',
                          padding: '12px 16px',
                          textDecoration: 'none',
                          color: '#374151',
                          fontSize: '14px',
                          fontWeight: '500',
                          borderBottom: '1px solid #f3f4f6'
                        }}
                      >
                        Manage Chits
                      </Link>
                      <Link
                        to="/auctions"
                        onClick={() => setAdminDropdownOpen(false)}
                        style={{
                          display: 'block',
                          padding: '12px 16px',
                          textDecoration: 'none',
                          color: '#374151',
                          fontSize: '14px',
                          fontWeight: '500',
                          borderBottom: '1px solid #f3f4f6'
                        }}
                      >
                        Manage Auctions
                      </Link>
                      <Link
                        to="/profile"
                        onClick={() => setAdminDropdownOpen(false)}
                        style={{
                          display: 'block',
                          padding: '12px 16px',
                          textDecoration: 'none',
                          color: '#374151',
                          fontSize: '14px',
                          fontWeight: '500'
                        }}
                      >
                        Reports
                      </Link>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Profile */}
            <Link
              to="/profile"
              className="btn btn-secondary"
              style={{
                padding: '10px 16px',
                fontSize: '14px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                textDecoration: 'none'
              }}
            >
              <UserCircle size={18} />
              <span className="desktop-only">Profile</span>
            </Link>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="btn btn-ghost"
              style={{
                padding: '10px 16px',
                fontSize: '14px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <LogOut size={18} />
              <span className="desktop-only">Logout</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="mobile-menu-btn"
              style={{
                display: 'none',
                padding: '8px',
                background: 'none',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="mobile-menu" style={{
            padding: '16px 20px',
            borderTop: '1px solid #e5e7eb',
            background: 'white'
          }}>
            {navLinks.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 16px',
                  textDecoration: 'none',
                  color: isActive(path) ? '#667eea' : '#6b7280',
                  background: isActive(path) ? '#ede9fe' : 'transparent',
                  borderRadius: '8px',
                  marginBottom: '8px',
                  fontWeight: '600'
                }}
              >
                <Icon size={20} />
                {label}
              </Link>
            ))}
          </div>
        )}
      </nav>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-btn {
            display: block !important;
          }
          .desktop-only {
            display: none !important;
          }
        }
      `}</style>
    </>
  )
}

export default Navbar