import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { login, clearError } from '../store/authSlice'
import {
  Mail, Lock, Eye, EyeOff, Wheat,
  TrendingUp, ShieldCheck, Users, IndianRupee,
} from 'lucide-react'

export default function Login() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { currentUser, error } = useSelector(state => state.auth)
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPass, setShowPass] = useState(false)

  useEffect(() => {
    if (currentUser) navigate('/', { replace: true })
  }, [currentUser])

  useEffect(() => () => dispatch(clearError()), [])

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    dispatch(login(form))
  }

  return (
    <div className="auth-page">
      <div className="auth-panel-left">
        <div className="auth-blob auth-blob-1" />
        <div className="auth-blob auth-blob-2" />

        <div className="auth-brand-large">
          <Wheat size={36} strokeWidth={1.8} />
          <span>Monthly Ration</span>
        </div>

        <div className="auth-hero-text">
          <h1>Track every rupee,<br />feed every family.</h1>
          <p>Your complete household grocery budget manager.</p>
        </div>

        <ul className="auth-features">
          <li>
            <span className="feature-icon"><ShieldCheck size={18} /></span>
            Personal &amp; secure per-user data
          </li>
          <li>
            <span className="feature-icon"><IndianRupee size={18} /></span>
            Monthly budget tracking &amp; alerts
          </li>
          <li>
            <span className="feature-icon"><TrendingUp size={18} /></span>
            Visual spending analytics
          </li>
          <li>
            <span className="feature-icon"><Users size={18} /></span>
            Separate accounts for every user
          </li>
        </ul>
      </div>

      <div className="auth-panel-right">
        <div className="auth-mobile-brand">
          <Wheat size={20} strokeWidth={1.8} />
          <span>Monthly Ration</span>
        </div>

        <div className="auth-form-card">
          <div className="auth-form-header">
            <h2>Welcome back</h2>
            <p>Sign in to continue to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {error && (
              <div className="auth-error">
                <ShieldCheck size={15} />
                {error}
              </div>
            )}

            <div className="auth-field">
              <label>Email address</label>
              <div className="input-icon-wrap">
                <Mail size={16} className="input-icon" />
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="auth-field">
              <label>Password</label>
              <div className="input-icon-wrap">
                <Lock size={16} className="input-icon" />
                <input
                  type={showPass ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="input-toggle-btn"
                  onClick={() => setShowPass(p => !p)}
                  tabIndex={-1}
                >
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <button type="submit" className="auth-submit-btn">
              Sign In
            </button>
          </form>

          <p className="auth-switch">
            Don&apos;t have an account?{' '}
            <Link to="/register">Create account</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
