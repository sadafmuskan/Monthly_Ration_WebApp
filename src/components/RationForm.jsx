import { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { addItem, updateItem } from '../store/rationSlice'
import { useRationContext } from '../context/RationContext'
import { Plus, Pencil, X, Check, IndianRupee, Tag } from 'lucide-react'

const CATEGORIES = ['Rice', 'Wheat', 'Sugar', 'Oil', 'Pulses', 'Milk', 'Spices', 'Other']
const UNITS = ['kg', 'g', 'L', 'ml', 'pack', 'dozen', 'piece']

const PRESETS = [
  { name: 'Rice', category: 'Rice', unit: 'kg' },
  { name: 'Wheat', category: 'Wheat', unit: 'kg' },
  { name: 'Sugar', category: 'Sugar', unit: 'kg' },
  { name: 'Oil', category: 'Oil', unit: 'L' },
  { name: 'Pulses', category: 'Pulses', unit: 'kg' },
  { name: 'Milk', category: 'Milk', unit: 'L' },
  { name: 'Spices', category: 'Spices', unit: 'pack' },
]

const emptyForm = {
  name: '',
  category: 'Rice',
  quantity: '',
  unit: 'kg',
  pricePerUnit: '',
  date: new Date().toISOString().slice(0, 10),
}

export default function RationForm() {
  const dispatch = useDispatch()
  const { showForm, editItem, closeForm } = useRationContext()
  const [form, setForm] = useState(emptyForm)

  useEffect(() => {
    setForm(editItem
      ? { name: editItem.name, category: editItem.category, quantity: editItem.quantity, unit: editItem.unit, pricePerUnit: editItem.pricePerUnit, date: editItem.date }
      : emptyForm
    )
  }, [editItem, showForm])

  if (!showForm) return null

  const totalCost = (Number(form.quantity) * Number(form.pricePerUnit)) || 0
  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  const handlePreset = p => setForm(prev => ({ ...prev, name: p.name, category: p.category, unit: p.unit }))

  const handleSubmit = e => {
    e.preventDefault()
    if (!form.name || !form.quantity || !form.pricePerUnit) return
    const item = {
      id: editItem ? editItem.id : Date.now().toString(),
      name: form.name,
      category: form.category,
      quantity: Number(form.quantity),
      unit: form.unit,
      pricePerUnit: Number(form.pricePerUnit),
      totalCost: Number(form.quantity) * Number(form.pricePerUnit),
      date: form.date,
      month: form.date.slice(0, 7),
    }
    dispatch(editItem ? updateItem(item) : addItem(item))
    closeForm()
  }

  return (
    <div className="modal-overlay" onClick={closeForm}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>
            {editItem
              ? <><Pencil size={16} strokeWidth={2} /> Edit Item</>
              : <><Plus size={17} strokeWidth={2.2} /> Add Ration Item</>
            }
          </h2>
          <button className="close-btn" onClick={closeForm} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label>Item Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter item name"
              required
            />
            <div className="presets">
              {PRESETS.map(p => (
                <button key={p.name} type="button" className="preset-btn" onClick={() => handlePreset(p)}>
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>
              <Tag size={13} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />
              Category
            </label>
            <select name="category" value={form.category} onChange={handleChange}>
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Quantity</label>
              <input
                type="number"
                name="quantity"
                value={form.quantity}
                onChange={handleChange}
                placeholder="0"
                min="0"
                step="0.1"
                required
              />
            </div>
            <div className="form-group">
              <label>Unit</label>
              <select name="unit" value={form.unit} onChange={handleChange}>
                {UNITS.map(u => <option key={u}>{u}</option>)}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Price Per Unit (₹)</label>
              <input
                type="number"
                name="pricePerUnit"
                value={form.pricePerUnit}
                onChange={handleChange}
                placeholder="0.00"
                min="0"
                step="0.01"
                required
              />
            </div>
            <div className="form-group">
              <label>Total Cost</label>
              <div className="total-display">
                <IndianRupee size={14} strokeWidth={2.2} />
                {totalCost.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
            </div>
          </div>

          <div className="form-group">
            <label>Date</label>
            <input type="date" name="date" value={form.date} onChange={handleChange} required />
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={closeForm}>
              <X size={14} /> Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Check size={15} />
              {editItem ? 'Update Item' : 'Add Item'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
