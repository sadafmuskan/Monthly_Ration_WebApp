import { useSelector, useDispatch } from 'react-redux'
import { deleteItem, setSearchQuery, setFilterCategory } from '../store/rationSlice'
import { useRationContext } from '../context/RationContext'
import { Pencil, Trash2, Search, Filter, PackageOpen } from 'lucide-react'

const CATEGORIES = ['All', 'Rice', 'Wheat', 'Sugar', 'Oil', 'Pulses', 'Milk', 'Spices', 'Other']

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

export default function RationList() {
  const dispatch = useDispatch()
  const { openEditForm } = useRationContext()
  const { items, searchQuery, filterCategory, selectedMonth } = useSelector(state => state.ration)

  const filtered = items
    .filter(item => item.month === selectedMonth)
    .filter(item => filterCategory === 'All' || item.category === filterCategory)
    .filter(item =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase())
    )

  const handleDelete = id => {
    if (window.confirm('Delete this item?')) dispatch(deleteItem(id))
  }

  return (
    <div className="card">
      <div className="card-header">
        <h3>Ration Items</h3>
        <div className="filters">
          <div className="search-wrap">
            <Search size={14} className="search-icon" />
            <input
              type="text"
              placeholder="Search items…"
              value={searchQuery}
              onChange={e => dispatch(setSearchQuery(e.target.value))}
              className="search-input"
            />
          </div>
          <div className="select-wrap">
            <Filter size={13} className="select-icon" />
            <select
              value={filterCategory}
              onChange={e => dispatch(setFilterCategory(e.target.value))}
              className="filter-select"
            >
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <PackageOpen size={40} strokeWidth={1.2} color="#d1d5db" />
          <p className="empty-title">No items found</p>
          <p className="empty-sub">Add your first ration item using the button above.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="ration-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Item Name</th>
                <th>Category</th>
                <th>Qty</th>
                <th>Unit</th>
                <th>Price / Unit</th>
                <th>Total Cost</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item, index) => (
                <tr key={item.id}>
                  <td className="row-num">{index + 1}</td>
                  <td className="item-name">{item.name}</td>
                  <td>
                    <span
                      className="category-badge"
                      style={{
                        background: `${CATEGORY_COLORS[item.category] || '#6b7280'}1a`,
                        color: CATEGORY_COLORS[item.category] || '#6b7280',
                        border: `1px solid ${CATEGORY_COLORS[item.category] || '#6b7280'}44`,
                      }}
                    >
                      {item.category}
                    </span>
                  </td>
                  <td>{item.quantity}</td>
                  <td>{item.unit}</td>
                  <td>₹{item.pricePerUnit.toLocaleString('en-IN')}</td>
                  <td className="cost-cell">₹{item.totalCost.toLocaleString('en-IN')}</td>
                  <td>
                    {new Date(item.date + 'T00:00:00').toLocaleDateString('en-IN', {
                      day: '2-digit',
                      month: 'short',
                    })}
                  </td>
                  <td>
                    <div className="action-btns">
                      <button
                        className="btn-icon edit"
                        onClick={() => openEditForm(item)}
                        title="Edit"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        className="btn-icon delete"
                        onClick={() => handleDelete(item.id)}
                        title="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan="6" className="total-label">Total for month</td>
                <td className="total-amount">
                  ₹{filtered.reduce((sum, item) => sum + item.totalCost, 0).toLocaleString('en-IN')}
                </td>
                <td colSpan="2" />
              </tr>
            </tfoot>
          </table>
        </div>
      )}
    </div>
  )
}
