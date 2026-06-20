import { useSelector } from 'react-redux'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, LineChart, Line, Cell,
} from 'recharts'

const CATEGORY_COLORS = {
  Rice: '#f59e0b',
  Wheat: '#d97706',
  Sugar: '#f43f5e',
  Oil: '#eab308',
  Pulses: '#22c55e',
  Milk: '#38bdf8',
  Spices: '#f97316',
  Other: '#a78bfa',
}

function getLastMonths(n) {
  const months = []
  const now = new Date()
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
    months.push(d.toISOString().slice(0, 7))
  }
  return months
}

export default function Reports() {
  const { items, budget } = useSelector(state => state.ration)

  const months = getLastMonths(6)

  const monthlyTrend = months.map(month => {
    const monthItems = items.filter(item => item.month === month)
    return {
      month: new Date(month + '-01').toLocaleDateString('en-IN', { month: 'short', year: '2-digit' }),
      expense: monthItems.reduce((sum, item) => sum + item.totalCost, 0),
      budget,
    }
  })

  const currentMonth = new Date().toISOString().slice(0, 7)
  const currentItems = items.filter(item => item.month === currentMonth)
  const categoryBreakdown = Object.entries(
    currentItems.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + item.totalCost
      return acc
    }, {})
  )
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)

  const monthlySummary = months
    .map(month => {
      const monthItems = items.filter(item => item.month === month)
      return {
        key: month,
        label: new Date(month + '-01').toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }),
        count: monthItems.length,
        total: monthItems.reduce((sum, item) => sum + item.totalCost, 0),
      }
    })
    .filter(m => m.count > 0)

  return (
    <div className="page">
      <div className="page-header">
        <h1>Reports & Analytics</h1>
        <p className="page-subtitle">Last 6 months overview</p>
      </div>

      <div className="card chart-card-full">
        <h3>Monthly Spending Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={monthlyTrend} margin={{ top: 10, right: 24, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `₹${v}`} width={70} />
            <Tooltip
              formatter={value => [`₹${value.toLocaleString('en-IN')}`, '']}
              contentStyle={{ borderRadius: 8, fontSize: 13 }}
            />
            <Legend iconType="circle" iconSize={10} />
            <Bar dataKey="expense" name="Expense" fill="#059669" radius={[4, 4, 0, 0]} />
            <Bar dataKey="budget" name="Budget" fill="#d1fae5" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="charts-grid">
        {categoryBreakdown.length > 0 ? (
          <div className="card chart-card">
            <h3>Current Month — Category Breakdown</h3>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart
                data={categoryBreakdown}
                layout="vertical"
                margin={{ top: 5, right: 24, left: 60, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11 }} tickFormatter={v => `₹${v}`} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 12 }} width={60} />
                <Tooltip
                  formatter={value => [`₹${value.toLocaleString('en-IN')}`, 'Expense']}
                  contentStyle={{ borderRadius: 8, fontSize: 13 }}
                />
                <Bar dataKey="value" name="Expense" radius={[0, 4, 4, 0]}>
                  {categoryBreakdown.map((entry, i) => (
                    <Cell key={i} fill={CATEGORY_COLORS[entry.name] || '#6b7280'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="card chart-card">
            <h3>Current Month — Category Breakdown</h3>
            <div className="empty-state">
              <div className="empty-icon">📊</div>
              <p>No data for current month</p>
            </div>
          </div>
        )}

        {monthlySummary.length > 0 ? (
          <div className="card">
            <h3>Monthly Summary</h3>
            <div className="table-wrapper">
              <table className="ration-table">
                <thead>
                  <tr>
                    <th>Month</th>
                    <th>Items</th>
                    <th>Total Expense</th>
                    <th>Budget</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {monthlySummary.map(m => (
                    <tr key={m.key}>
                      <td style={{ fontWeight: 500 }}>{m.label}</td>
                      <td>{m.count}</td>
                      <td>₹{m.total.toLocaleString('en-IN')}</td>
                      <td>₹{budget.toLocaleString('en-IN')}</td>
                      <td>
                        <span className={`status-badge ${m.total <= budget ? 'status-ok' : 'status-over'}`}>
                          {m.total <= budget ? 'Within Budget' : 'Over Budget'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="card">
            <h3>Monthly Summary</h3>
            <div className="empty-state">
              <div className="empty-icon">📋</div>
              <p>No monthly data yet. Start adding items!</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
