import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setBudget } from '../store/rationSlice'
import { useRationContext } from '../context/RationContext'
import { Wallet, Check, X } from 'lucide-react'

export default function BudgetModal() {
  const dispatch = useDispatch()
  const { budget } = useSelector(state => state.ration)
  const { setShowBudgetModal } = useRationContext()
  const [value, setValue] = useState(budget)

  const handleSave = () => {
    if (Number(value) >= 0) {
      dispatch(setBudget(Number(value)))
      setShowBudgetModal(false)
    }
  }

  return (
    <div className="modal-overlay" onClick={() => setShowBudgetModal(false)}>
      <div className="modal modal-sm" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2><Wallet size={16} strokeWidth={2} /> Monthly Budget</h2>
          <button className="close-btn" onClick={() => setShowBudgetModal(false)}>
            <X size={18} />
          </button>
        </div>
        <div className="form">
          <div className="form-group">
            <label>Budget Amount (₹)</label>
            <input
              type="number"
              value={value}
              onChange={e => setValue(e.target.value)}
              min="0"
              placeholder="e.g. 15000"
              autoFocus
            />
            <span className="field-hint">Set your total monthly grocery budget</span>
          </div>
          <div className="form-actions">
            <button className="btn btn-secondary" onClick={() => setShowBudgetModal(false)}>
              <X size={14} /> Cancel
            </button>
            <button className="btn btn-primary" onClick={handleSave}>
              <Check size={15} /> Save Budget
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
