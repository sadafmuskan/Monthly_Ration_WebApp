import { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { addExpense, updateExpense } from '../store/expenseSlice'
import { useRationContext } from '../context/RationContext'
import { Plus, Pencil, X, Check, IndianRupee, FileText } from 'lucide-react'

export const EXPENSE_CATEGORIES = [
  'Rent', 'Food', 'Salon', 'Shopping', 'Transport',
  'Utilities', 'Medical', 'Entertainment', 'Education', 'Other',
]

const empty = {
  title: '',
  category: 'Rent',
  amount: '',
  date: new Date().toISOString().slice(0, 10),
  note: '',
}

export default function ExpenseForm() {
  const dispatch = useDispatch()
  const { showExpenseForm, editExpense, closeExpenseForm } = useRationContext()
  const [form, setForm] = useState(empty)

  useEffect(() => {
    setForm(
      editExpense
        ? {
            title: editExpense.title,
            category: editExpense.category,
            amount: editExpense.amount,
            date: editExpense.date,
            note: editExpense.note || '',
          }
        : empty
    )
  }, [editExpense, showExpenseForm])

  if (!showExpenseForm) return null

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    if (!form.amount || Number(form.amount) <= 0) return

    const item = {
      id: editExpense ? editExpense.id : Date.now().toString(),
      title: form.title.trim() || form.category,
      category: form.category,
      amount: Number(form.amount),
      date: form.date,
      month: form.date.slice(0, 7),
      note: form.note.trim(),
    }

    dispatch(editExpense ? updateExpense(item) : addExpense(item))
    closeExpenseForm()
  }

  return (
    <div className="modal-overlay" onClick={closeExpenseForm}>
      <div className="modal modal-sm" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>
            {editExpense
              ? <><Pencil size={16} strokeWidth={2} /> Edit Expense</>
              : <><Plus size={17} strokeWidth={2.2} /> Add Expense</>
            }
          </h2>
          <button className="close-btn" onClick={closeExpenseForm} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="form">
          <div className="form-row">
            <div className="form-group">
              <label>Category</label>
              <select name="category" value={form.category} onChange={handleChange}>
                {EXPENSE_CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Amount (₹)</label>
              <div className="input-prefix-wrap">
                <IndianRupee size={14} className="input-prefix-icon" />
                <input
                  type="number"
                  name="amount"
                  value={form.amount}
                  onChange={handleChange}
                  placeholder="0"
                  min="1"
                  step="1"
                  required
                  className="with-prefix"
                />
              </div>
            </div>
          </div>

          <div className="form-group">
            <label>
              <FileText size={13} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />
              Title / Description
            </label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder={`e.g. Monthly ${form.category}`}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Date</label>
              <input type="date" name="date" value={form.date} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Note (optional)</label>
              <input
                type="text"
                name="note"
                value={form.note}
                onChange={handleChange}
                placeholder="Extra details…"
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={closeExpenseForm}>
              <X size={14} /> Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Check size={15} />
              {editExpense ? 'Update' : 'Add Expense'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
