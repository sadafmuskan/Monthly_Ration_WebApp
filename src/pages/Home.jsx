import { useDispatch, useSelector } from 'react-redux'
import { setSelectedMonth } from '../store/rationSlice'
import { useRationContext } from '../context/RationContext'
import Dashboard from '../components/Dashboard'
import RationList from '../components/RationList'
import RationForm from '../components/RationForm'
import BudgetModal from '../components/BudgetModal'
import MonthlyCalendar from '../components/MonthlyCalendar'
import CategorySummary from '../components/CategorySummary'
import ExpenseForm from '../components/ExpenseForm'
import { CalendarDays, ShoppingCart, ReceiptText } from 'lucide-react'

export default function Home() {
  const dispatch = useDispatch()
  const { selectedMonth } = useSelector(state => state.ration)
  const { openAddForm, showBudgetModal, openExpenseForm } = useRationContext()

  const monthLabel = new Date(selectedMonth + '-01').toLocaleDateString('en-IN', {
    month: 'long', year: 'numeric',
  })

  return (
    <div className="page">
      {/* ── Page header ── */}
      <div className="page-header">
        <div className="page-title-row">
          <div>
            <h1>Ration &amp; Expense Tracker</h1>
            <p className="page-subtitle">{monthLabel}</p>
          </div>
          <div className="header-actions">
            <div className="month-input-wrap">
              <CalendarDays size={14} className="month-input-icon" />
              <input
                type="month"
                value={selectedMonth}
                onChange={e => dispatch(setSelectedMonth(e.target.value))}
                className="month-input with-icon"
              />
            </div>
            <button className="btn btn-outline" onClick={() => openExpenseForm()}>
              <ReceiptText size={14} />
              <span>Expense</span>
            </button>
            <button className="btn btn-primary" onClick={openAddForm}>
              <ShoppingCart size={14} />
              <span>Ration</span>
            </button>
          </div>
        </div>
      </div>

      {/* ── Dashboard stats + charts ── */}
      <Dashboard />

      {/* ── Ration items table (below the Ration category chart) ── */}
      <RationList />

      {/* ── Monthly expenses by category ── */}
      <CategorySummary />

      {/* ── Year-at-a-glance calendar (bottom) ── */}
      <MonthlyCalendar />

      {/* ── Modals ── */}
      <RationForm />
      <ExpenseForm />
      {showBudgetModal && <BudgetModal />}
    </div>
  )
}
