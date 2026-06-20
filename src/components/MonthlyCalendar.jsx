import { useSelector, useDispatch } from 'react-redux'
import { setSelectedMonth } from '../store/rationSlice'
import { CalendarDays, TrendingUp, TrendingDown, Minus } from 'lucide-react'

const MONTH_NAMES = [
  'January', 'February', 'March', 'April',
  'May', 'June', 'July', 'August',
  'September', 'October', 'November', 'December',
]

const SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function fmt(n) {
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`
  if (n >= 1000) return `₹${(n / 1000).toFixed(1)}k`
  return `₹${n}`
}

export default function MonthlyCalendar() {
  const dispatch = useDispatch()
  const { items, budget, selectedMonth } = useSelector(s => s.ration)
  const { expenses } = useSelector(s => s.expense)

  const today = new Date()
  const year = today.getFullYear()
  const currentKey = today.toISOString().slice(0, 7)

  const months = MONTH_NAMES.map((_, i) => {
    const key = `${year}-${String(i + 1).padStart(2, '0')}`
    const rationAmt = items.filter(it => it.month === key).reduce((s, it) => s + it.totalCost, 0)
    const expAmt = expenses.filter(e => e.month === key).reduce((s, e) => s + e.amount, 0)
    const total = rationAmt + expAmt
    return {
      key,
      short: SHORT[i],
      total,
      rationAmt,
      expAmt,
      hasData: total > 0,
      isOver: budget > 0 && total > budget,
      isSelected: selectedMonth === key,
      isCurrent: key === currentKey,
    }
  })

  const yearTotal = months.reduce((s, m) => s + m.total, 0)
  const monthsWithData = months.filter(m => m.hasData).length

  return (
    <div className="card calendar-card">
      <div className="calendar-header">
        <div className="calendar-title">
          <CalendarDays size={16} strokeWidth={2} />
          <span>{year} — Year at a Glance</span>
        </div>
        <div className="calendar-meta">
          {monthsWithData > 0 && (
            <span className="calendar-year-total">
              Total {year}: <strong>{fmt(yearTotal)}</strong>
            </span>
          )}
          <div className="calendar-legend">
            <span className="legend-item ok">
              <span className="legend-dot" />
              Within budget
            </span>
            <span className="legend-item over">
              <span className="legend-dot" />
              Over budget
            </span>
          </div>
        </div>
      </div>

      <div className="year-grid">
        {months.map(m => (
          <button
            key={m.key}
            className={[
              'month-tile',
              m.isSelected ? 'tile-selected' : '',
              m.hasData ? (m.isOver ? 'tile-over' : 'tile-ok') : 'tile-empty',
              m.isCurrent && !m.isSelected ? 'tile-current' : '',
            ].filter(Boolean).join(' ')}
            onClick={() => dispatch(setSelectedMonth(m.key))}
          >
            <span className="tile-month">{m.short}</span>

            {m.hasData ? (
              <>
                <span className="tile-total">{fmt(m.total)}</span>

                {m.rationAmt > 0 && m.expAmt > 0 && (
                  <div className="tile-breakdown">
                    <span className="tile-ration-dot" title={`Ration: ${fmt(m.rationAmt)}`} />
                    <span className="tile-exp-dot" title={`Expenses: ${fmt(m.expAmt)}`} />
                  </div>
                )}

                <span className={`tile-badge ${m.isOver ? 'badge-over' : 'badge-ok'}`}>
                  {m.isOver
                    ? <><TrendingUp size={9} /> Over</>
                    : <><TrendingDown size={9} /> OK</>
                  }
                </span>
              </>
            ) : (
              <span className="tile-empty-icon">
                <Minus size={13} />
              </span>
            )}

            {m.isCurrent && <span className="tile-today-dot" />}
          </button>
        ))}
      </div>
    </div>
  )
}
