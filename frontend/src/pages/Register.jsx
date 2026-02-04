import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { User, Mail, Lock, Eye, EyeOff, ArrowRight, CheckCircle, Sparkles, Shield, Users, Award } from 'lucide-react'

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'user'
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setLoading(true)
    try {
      // Remove confirmPassword before sending
      const { confirmPassword, ...userData } = formData
      await register(userData)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Registration failed. Please try again.')
      console.error('Registration error:', err)
    } finally {
      setLoading(false)
    }
  }

  const benefits = [
    { icon: Shield, text: 'Secure Platform', description: 'Bank-level security for your funds' },
    { icon: Users, text: 'Transparent Chits', description: 'Clear rules, no hidden fees' },
    { icon: Award, text: 'Fair Distribution', description: 'Lucky draw or auction - you choose' }
  ]

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '-100px', left: '-100px', width: '300px', height: '300px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%', filter: 'blur(60px)' }}></div>
      <div style={{ position: 'absolute', bottom: '-100px', right: '-100px', width: '400px', height: '400px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%', filter: 'blur(80px)' }}></div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', maxWidth: '1100px', width: '100%', background: 'white', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.3)', position: 'relative', zIndex: 1 }}>

        {/* Form Section */}
        <div style={{ padding: '60px 50px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ marginBottom: '32px' }}>
            <h2 style={{ fontSize: '32px', fontWeight: '800', color: '#1f2937', marginBottom: '8px' }}>
              Create Account
            </h2>
            <p style={{ fontSize: '15px', color: '#6b7280' }}>
              Join the platform and start investing smartly
            </p>
          </div>

          {error && (
            <div style={{ background: '#fee2e2', border: '2px solid #ef4444', borderRadius: '12px', padding: '14px', marginBottom: '20px', color: '#991b1b', fontSize: '14px', fontWeight: '600' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '700', color: '#374151', marginBottom: '8px' }}>
                Username
              </label>
              <div style={{ position: 'relative' }}>
                <User size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                <input
                  type="text"
                  value={formData.username}
                  onChange={(e) => setFormData({...formData, username: e.target.value})}
                  placeholder="Choose a username"
                  required
                  style={{ width: '100%', padding: '14px 14px 14px 48px', border: '2px solid #e5e7eb', borderRadius: '12px', fontSize: '15px', fontWeight: '500', outline: 'none', transition: 'all 0.2s' }}
                />
              </div>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '700', color: '#374151', marginBottom: '8px' }}>
                Email Address
              </label>
              <div style={{ position: 'relative' }}>
                <Mail size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="your@email.com"
                  required
                  style={{ width: '100%', padding: '14px 14px 14px 48px', border: '2px solid #e5e7eb', borderRadius: '12px', fontSize: '15px', fontWeight: '500', outline: 'none', transition: 'all 0.2s' }}
                />
              </div>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '700', color: '#374151', marginBottom: '8px' }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <Lock size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  placeholder="Create a strong password"
                  required
                  style={{ width: '100%', padding: '14px 48px 14px 48px', border: '2px solid #e5e7eb', borderRadius: '12px', fontSize: '15px', fontWeight: '500', outline: 'none', transition: 'all 0.2s' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}
                >
                  {showPassword ? <EyeOff size={20} color="#9ca3af" /> : <Eye size={20} color="#9ca3af" />}
                </button>
              </div>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '700', color: '#374151', marginBottom: '8px' }}>
                Confirm Password
              </label>
              <div style={{ position: 'relative' }}>
                <Lock size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                  placeholder="Confirm your password"
                  required
                  style={{ width: '100%', padding: '14px 48px 14px 48px', border: '2px solid #e5e7eb', borderRadius: '12px', fontSize: '15px', fontWeight: '500', outline: 'none', transition: 'all 0.2s' }}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}
                >
                  {showConfirmPassword ? <EyeOff size={20} color="#9ca3af" /> : <Eye size={20} color="#9ca3af" />}
                </button>
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '700', color: '#374151', marginBottom: '8px' }}>
                Account Type
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div
                  onClick={() => setFormData({...formData, role: 'user'})}
                  style={{
                    padding: '14px',
                    border: formData.role === 'user' ? '2px solid #10b981' : '2px solid #e5e7eb',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    background: formData.role === 'user' ? '#d1fae5' : 'white',
                    textAlign: 'center',
                    fontWeight: '700',
                    fontSize: '14px',
                    color: formData.role === 'user' ? '#065f46' : '#6b7280',
                    transition: 'all 0.2s'
                  }}
                >
                  <User size={20} style={{ display: 'block', margin: '0 auto 6px' }} />
                  Member
                </div>
                <div
                  onClick={() => setFormData({...formData, role: 'admin'})}
                  style={{
                    padding: '14px',
                    border: formData.role === 'admin' ? '2px solid #10b981' : '2px solid #e5e7eb',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    background: formData.role === 'admin' ? '#fef3c7' : 'white',
                    textAlign: 'center',
                    fontWeight: '700',
                    fontSize: '14px',
                    color: formData.role === 'admin' ? '#78350f' : '#6b7280',
                    transition: 'all 0.2s'
                  }}
                >
                  <Shield size={20} style={{ display: 'block', margin: '0 auto 6px' }} />
                  Admin
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '16px',
                background: loading ? '#9ca3af' : 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                fontSize: '16px',
                fontWeight: '700',
                cursor: loading ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                boxShadow: '0 10px 30px rgba(16, 185, 129, 0.3)',
                transition: 'all 0.3s',
                marginBottom: '24px'
              }}
            >
              {loading ? 'Creating Account...' : (
                <>
                  <CheckCircle size={20} />
                  Create Account
                  <ArrowRight size={20} />
                </>
              )}
            </button>
          </form>

          <div style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '15px', color: '#6b7280' }}>
              Already have an account?{' '}
              <Link to="/login" style={{ color: '#10b981', fontWeight: '700', textDecoration: 'none' }}>
                Sign In
              </Link>
            </p>
          </div>
        </div>

        {/* Benefits Section */}
        <div style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', padding: '60px 50px', color: 'white', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '200px', height: '200px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>

          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
              <div style={{ width: '48px', height: '48px', background: 'white', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Sparkles size={28} color="#10b981" />
              </div>
              <h1 style={{ fontSize: '28px', fontWeight: '800', margin: 0 }}>ChitAuction</h1>
            </div>

            <h2 style={{ fontSize: '36px', fontWeight: '800', marginBottom: '16px', lineHeight: '1.2' }}>
              Join Thousands of Smart Investors
            </h2>
            <p style={{ fontSize: '16px', opacity: 0.9, marginBottom: '40px', lineHeight: '1.6' }}>
              Experience transparent chit funds with clear rules, no hidden fees, and complete control over your investments.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {benefits.map((benefit, index) => (
                <div key={index} style={{ display: 'flex', alignItems: 'start', gap: '16px' }}>
                  <div style={{ width: '48px', height: '48px', background: 'rgba(255,255,255,0.2)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <benefit.icon size={24} />
                  </div>
                  <div>
                    <div style={{ fontSize: '18px', fontWeight: '700', marginBottom: '4px' }}>{benefit.text}</div>
                    <div style={{ fontSize: '14px', opacity: 0.9 }}>{benefit.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ position: 'relative', zIndex: 1, paddingTop: '40px', borderTop: '1px solid rgba(255,255,255,0.2)' }}>
            <p style={{ fontSize: '14px', opacity: '0.8' }}>
              © 2026 ChitAuction. Secure & Transparent.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register

