import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { Wheat, Home, BarChart2, Wallet, LogOut, Pencil } from 'lucide-react'
import { logout } from '../store/authSlice'
import { useRationContext } from '../context/RationContext'

export default function Navbar() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { budget } = useSelector(state => state.ration)
  const { currentUser } = useSelector(state => state.auth)
  const { setShowBudgetModal } = useRationContext()
  const location = useLocation()

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login', { replace: true })
  }

  const initials = currentUser?.name
    ? currentUser.name.trim().split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()
    : '?'

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Wheat size={22} strokeWidth={1.8} />
        <span className="navbar-title">Monthly Ration</span>
      </div>

      <div className="navbar-links">
        <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
          <Home size={15} />
          <span>Home</span>
        </Link>
        <Link to="/reports" className={`nav-link ${location.pathname === '/reports' ? 'active' : ''}`}>
          <BarChart2 size={15} />
          <span>Reports</span>
        </Link>
      </div>

      <div className="navbar-right">
        <button className="budget-btn" onClick={() => setShowBudgetModal(true)}>
          <Wallet size={14} />
          <span>₹{budget.toLocaleString('en-IN')}</span>
          <Pencil size={12} className="budget-edit-icon" />
        </button>

        <div className="nav-user-wrap">
          <div className="user-avatar" title={currentUser?.name}>{initials}</div>
          <span className="user-name">{currentUser?.name}</span>
        </div>

        <button className="logout-btn" onClick={handleLogout} title="Sign out">
          <LogOut size={16} />
        </button>
      </div>
    </nav>
  )
}
