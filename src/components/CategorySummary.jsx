import { useSelector, useDispatch } from 'react-redux'
import { deleteExpense } from '../store/expenseSlice'
import { useRationContext } from '../context/RationContext'
import {
  Home, UtensilsCrossed, Scissors, ShoppingBag, Bus,
  Zap, Heart, Film, BookOpen, Package, Plus, Pencil, Trash2,
  ReceiptText, ShoppingCart,
} from 'lucide-react'

export const CAT_CONFIG = {
  Rent:          { Icon: Home,            color: '#3b82f6', bg: '#eff6ff' },
  Food:          { Icon: UtensilsCrossed, color: '#f59e0b', bg: '#fffbeb' },
  Salon:         { Icon: Scissors,        color: '#ec4899', bg: '#fdf2f8' },
  Shopping:      { Icon: ShoppingBag,     color: '#8b5cf6', bg: '#f5f3ff' },
  Transport:     { Icon: Bus,             color: '#06b6d4', bg: '#ecfeff' },
  Utilities:     { Icon: Zap,             color: '#f97316', bg: '#fff7ed' },
  Medical:       { Icon: Heart,           color: '#ef4444', bg: '#fef2f2' },
  Entertainment: { Icon: Film,            color: '#a855f7', bg: '#faf5ff' },
  Education:     { Icon: BookOpen,        color: '#14b8a6', bg: '#f0fdfa' },
  Ration:        { Icon: ShoppingCart,    color: '#10b981', bg: '#f0fdf4' },
  Other:         { Icon: Package,         color: '#6b7280', bg: '#f9fafb' },
}

export default function CategorySummary() {
  const dispatch = useDispatch()
  const { expenses } = useSelector(s => s.expense)
  const { items: rationItems, selectedMonth } = useSelector(s => s.ration)
  const { openExpenseForm } = useRationContext()

  const monthLabel = new Date(selectedMonth + '-01').toLocaleDateString('en-IN', {
    month: 'long', year: 'numeric',
  })

  const monthExpenses = expenses.filter(e => e.month === selectedMonth)

  // Build category totals (general expenses + ration as a separate category)
  const catTotals = { ...monthExpenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount
    return acc
  }, {}) }

  const rationTotal = rationItems
    .filter(it => it.month === selectedMonth)
    .reduce((s, it) => s + it.totalCost, 0)
  if (rationTotal > 0) catTotals['Ration'] = (catTotals['Ration'] || 0) + rationTotal

  const sorted = Object.entries(catTotals)
    .map(([category, total]) => ({ category, total }))
    .sort((a, b) => b.total - a.total)

  const grandTotal = sorted.reduce((s, c) => s + c.total, 0)
  const maxAmt = sorted[0]?.total || 1

  const handleDelete = id => {
    if (window.confirm('Delete this expense?')) dispatch(deleteExpense(id))
  }

  return (
    <div className="expense-section">

      {/* ── Category bar summary ── */}
      <div className="card">
        <div className="card-header">
          <div className="card-title-group">
            <ReceiptText size={16} color="var(--primary)" />
            <h3>Monthly Spending — {monthLabel}</h3>
          </div>
          <button className="btn btn-outline" onClick={() => openExpenseForm()}>
            <Plus size={14} /> Add Expense
          </button>
        </div>

        {sorted.length === 0 ? (
          <div className="empty-state">
            <ReceiptText size={38} strokeWidth={1.2} color="#d1d5db" />
            <p className="empty-title">No spending recorded</p>
            <p className="empty-sub">Add expenses like Rent, Food, Salon, Shopping…</p>
          </div>
        ) : (
          <div className="cat-bars-wrap">
            {sorted.map(({ category, total }) => {
              const cfg = CAT_CONFIG[category] || CAT_CONFIG.Other
              const pct = (total / maxAmt) * 100
              const share = ((total / grandTotal) * 100).toFixed(1)
              return (
                <div key={category} className="cat-bar-row">
                  <div className="cat-bar-info">
                    <span className="cat-icon-pill" style={{ background: cfg.bg, color: cfg.color }}>
                      <cfg.Icon size={14} strokeWidth={1.8} />
                    </span>
                    <span className="cat-bar-name">{category}</span>
                    <span className="cat-bar-pct">{share}%</span>
                  </div>
                  <div className="cat-bar-track">
                    <div
                      className="cat-bar-fill"
                      style={{ width: `${pct}%`, background: cfg.color }}
                    />
                  </div>
                  <div className="cat-bar-amt" style={{ color: cfg.color }}>
                    ₹{total.toLocaleString('en-IN')}
                  </div>
                </div>
              )
            })}

            <div className="cat-grand-total">
              <span>Grand Total (Ration + Expenses)</span>
              <strong>₹{grandTotal.toLocaleString('en-IN')}</strong>
            </div>
          </div>
        )}
      </div>

      {/* ── Individual expense rows ── */}
      {monthExpenses.length > 0 && (
        <div className="card">
          <div className="card-header">
            <h3>Expense Details</h3>
          </div>
          <div className="table-wrapper">
            <table className="ration-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Note</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {monthExpenses.map((exp, i) => {
                  const cfg = CAT_CONFIG[exp.category] || CAT_CONFIG.Other
                  return (
                    <tr key={exp.id}>
                      <td className="row-num">{i + 1}</td>
                      <td className="item-name">{exp.title}</td>
                      <td>
                        <span
                          className="category-badge"
                          style={{
                            background: cfg.bg,
                            color: cfg.color,
                            border: `1px solid ${cfg.color}44`,
                          }}
                        >
                          <cfg.Icon size={11} strokeWidth={2} />
                          {exp.category}
                        </span>
                      </td>
                      <td className="cost-cell">₹{exp.amount.toLocaleString('en-IN')}</td>
                      <td>
                        {new Date(exp.date + 'T00:00:00').toLocaleDateString('en-IN', {
                          day: '2-digit', month: 'short',
                        })}
                      </td>
                      <td className="note-cell">{exp.note || '—'}</td>
                      <td>
                        <div className="action-btns">
                          <button className="btn-icon edit" onClick={() => openExpenseForm(exp)} title="Edit">
                            <Pencil size={14} />
                          </button>
                          <button className="btn-icon delete" onClick={() => handleDelete(exp.id)} title="Delete">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan="3" className="total-label">Total Expenses</td>
                  <td className="total-amount">
                    ₹{monthExpenses.reduce((s, e) => s + e.amount, 0).toLocaleString('en-IN')}
                  </td>
                  <td colSpan="3" />
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
