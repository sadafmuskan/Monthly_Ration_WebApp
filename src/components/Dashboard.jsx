import { useSelector } from 'react-redux'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts'
import { ShoppingCart, ReceiptText, Wallet, AlertTriangle, IndianRupee } from 'lucide-react'

const RATION_CAT_COLORS = {
  Rice: '#f59e0b', Wheat: '#d97706', Sugar: '#f43f5e',
  Oil: '#eab308', Pulses: '#22c55e', Milk: '#38bdf8',
  Spices: '#f97316', Other: '#a78bfa',
}

const RADIAN = Math.PI / 180
const renderLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.06) return null
  const r = innerRadius + (outerRadius - innerRadius) * 0.55
  const x = cx + r * Math.cos(-midAngle * RADIAN)
  const y = cy + r * Math.sin(-midAngle * RADIAN)
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight="700">
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  )
}

export default function Dashboard() {
  const { items, budget, selectedMonth } = useSelector(s => s.ration)
  const { expenses } = useSelector(s => s.expense)

  const monthRation  = items.filter(it => it.month === selectedMonth)
  const monthExpense = expenses.filter(e => e.month === selectedMonth)

  const rationTotal  = monthRation.reduce((s, it) => s + it.totalCost, 0)
  const expenseTotal = monthExpense.reduce((s, e) => s + e.amount, 0)
  const grandTotal   = rationTotal + expenseTotal
  const remaining    = budget - grandTotal
  const budgetPct    = budget > 0 ? Math.min((grandTotal / budget) * 100, 100) : 0

  const rationCatData = Object.entries(
    monthRation.reduce((acc, it) => {
      acc[it.category] = (acc[it.category] || 0) + it.totalCost
      return acc
    }, {})
  ).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value)

  const stats = [
    {
      label: 'Ration Items',
      value: monthRation.length,
      sub: `${rationCatData.length} categories`,
      Icon: ShoppingCart,
      color: '#059669',
      bg: '#f0fdf4',
    },
    {
      label: 'Other Expenses',
      value: monthExpense.length,
      sub: `₹${expenseTotal.toLocaleString('en-IN')}`,
      Icon: ReceiptText,
      color: '#8b5cf6',
      bg: '#f5f3ff',
    },
    {
      label: 'Total Spending',
      value: `₹${grandTotal.toLocaleString('en-IN')}`,
      sub: `Ration + Expenses`,
      Icon: IndianRupee,
      color: '#ef4444',
      bg: '#fef2f2',
    },
    {
      label: remaining >= 0 ? 'Remaining Budget' : 'Over Budget',
      value: `₹${Math.abs(remaining).toLocaleString('en-IN')}`,
      sub: remaining < 0 ? 'Limit exceeded' : 'Still available',
      Icon: remaining >= 0 ? Wallet : AlertTriangle,
      color: remaining >= 0 ? '#10b981' : '#ef4444',
      bg: remaining >= 0 ? '#f0fdf4' : '#fef2f2',
    },
  ]

  return (
    <div className="dashboard">
      {/* ── Stat cards ── */}
      <div className="stats-grid">
        {stats.map(s => (
          <div key={s.label} className="stat-card" style={{ borderTop: `4px solid ${s.color}` }}>
            <div className="stat-icon-wrap" style={{ background: s.bg }}>
              <s.Icon size={19} color={s.color} strokeWidth={1.8} />
            </div>
            <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-sublabel">{s.sub}</div>
          </div>
        ))}
      </div>

      {/* ── Budget progress bar ── */}
      <div className="card budget-progress-card">
        <div className="budget-progress-header">
          <span>Budget Utilization  <span className="bp-breakdown">(Ration ₹{rationTotal.toLocaleString('en-IN')} + Expenses ₹{expenseTotal.toLocaleString('en-IN')})</span></span>
          <span style={{ color: remaining < 0 ? '#ef4444' : '#059669', fontWeight: 700 }}>
            {budget > 0 ? `${((grandTotal / budget) * 100).toFixed(1)}%` : '—'}
          </span>
        </div>
        <div className="progress-bar">
          {/* Stacked bar: ration portion + expense portion */}
          <div
            className="progress-fill progress-ration"
            style={{ width: `${budget > 0 ? Math.min((rationTotal / budget) * 100, 100) : 0}%` }}
          />
          <div
            className="progress-fill progress-expense"
            style={{
              width: `${budget > 0 ? Math.min((expenseTotal / budget) * 100, 100 - Math.min((rationTotal / budget) * 100, 100)) : 0}%`,
              left: `${budget > 0 ? Math.min((rationTotal / budget) * 100, 100) : 0}%`,
              position: 'absolute',
            }}
          />
        </div>
        <div className="budget-progress-labels">
          <span>
            <span className="bp-dot bp-ration" /> Ration &nbsp;
            <span className="bp-dot bp-expense" /> Expenses
          </span>
          <span>Budget: ₹{budget.toLocaleString('en-IN')}</span>
        </div>
      </div>

      {/* ── Ration category charts ── */}
      {rationCatData.length > 0 && (
        <div className="charts-grid">
          <div className="card chart-card">
            <h3>Ration — Category Spending</h3>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={rationCatData} margin={{ top: 5, right: 16, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} tickFormatter={v => `₹${v}`} width={62} />
                <Tooltip
                  formatter={v => [`₹${v.toLocaleString('en-IN')}`, 'Expense']}
                  contentStyle={{ borderRadius: 8, fontSize: 12 }}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {rationCatData.map(entry => (
                    <Cell key={entry.name} fill={RATION_CAT_COLORS[entry.name] || '#6b7280'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="card chart-card">
            <h3>Ration Distribution</h3>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={rationCatData}
                  cx="50%"
                  cy="44%"
                  innerRadius={52}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="value"
                  nameKey="name"
                  labelLine={false}
                  label={renderLabel}
                >
                  {rationCatData.map(entry => (
                    <Cell key={entry.name} fill={RATION_CAT_COLORS[entry.name] || '#6b7280'} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={v => [`₹${v.toLocaleString('en-IN')}`, 'Expense']}
                  contentStyle={{ borderRadius: 8, fontSize: 12 }}
                />
                <Legend iconType="circle" iconSize={9} wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  )
}
