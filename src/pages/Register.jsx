import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { register, clearError } from '../store/authSlice'
import {
  User, Mail, Lock, Eye, EyeOff, Wheat,
  TrendingUp, ShieldCheck, Users, AlertCircle,
} from 'lucide-react'

export default function Register() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { currentUser, error } = useSelector(state => state.auth)
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [showPass, setShowPass] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [localError, setLocalError] = useState('')

  useEffect(() => {
    if (currentUser) navigate('/', { replace: true })
  }, [currentUser])

  useEffect(() => () => dispatch(clearError()), [])

  const handleChange = e => {
    setLocalError('')
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = e => {
    e.preventDefault()
    if (form.password.length < 6) {
      setLocalError('Password must be at least 6 characters.')
      return
    }
    if (form.password !== form.confirm) {
      setLocalError('Passwords do not match.')
      return
    }
    dispatch(register({ name: form.name, email: form.email, password: form.password }))
  }

  const displayError = localError || error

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
          <h1>Start tracking<br />your household<br />budget today.</h1>
          <p>Free, private, and stored on your device.</p>
        </div>

        <ul className="auth-features">
          <li>
            <span className="feature-icon"><ShieldCheck size={18} /></span>
            Data stays on your device
          </li>
          <li>
            <span className="feature-icon"><Users size={18} /></span>
            Multiple accounts on one device
          </li>
          <li>
            <span className="feature-icon"><TrendingUp size={18} /></span>
            Rich analytics &amp; reports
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
            <h2>Create account</h2>
            <p>Get started — it&apos;s completely free</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {displayError && (
              <div className="auth-error">
                <AlertCircle size={15} />
                {displayError}
              </div>
            )}

            <div className="auth-field">
              <label>Full name</label>
              <div className="input-icon-wrap">
                <User size={16} className="input-icon" />
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                  autoComplete="name"
                />
              </div>
            </div>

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

            <div className="form-row-2">
              <div className="auth-field">
                <label>Password</label>
                <div className="input-icon-wrap">
                  <Lock size={16} className="input-icon" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Min. 6 characters"
                    required
                    autoComplete="new-password"
                  />
                  <button type="button" className="input-toggle-btn" onClick={() => setShowPass(p => !p)} tabIndex={-1}>
                    {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              <div className="auth-field">
                <label>Confirm password</label>
                <div className="input-icon-wrap">
                  <Lock size={16} className="input-icon" />
                  <input
                    type={showConfirm ? 'text' : 'password'}
                    name="confirm"
                    value={form.confirm}
                    onChange={handleChange}
                    placeholder="Repeat password"
                    required
                    autoComplete="new-password"
                  />
                  <button type="button" className="input-toggle-btn" onClick={() => setShowConfirm(p => !p)} tabIndex={-1}>
                    {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>
            </div>

            <button type="submit" className="auth-submit-btn">
              Create Account
            </button>
          </form>

          <p className="auth-switch">
            Already have an account?{' '}
            <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
