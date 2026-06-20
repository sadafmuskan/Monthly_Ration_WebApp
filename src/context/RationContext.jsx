import { createContext, useContext, useState } from 'react'

const RationContext = createContext()

export function RationProvider({ children }) {
  const [showForm, setShowForm] = useState(false)
  const [editItem, setEditItem] = useState(null)
  const [showBudgetModal, setShowBudgetModal] = useState(false)
  const [showExpenseForm, setShowExpenseForm] = useState(false)
  const [editExpense, setEditExpense] = useState(null)

  const openAddForm = () => { setEditItem(null); setShowForm(true) }
  const openEditForm = item => { setEditItem(item); setShowForm(true) }
  const closeForm = () => { setShowForm(false); setEditItem(null) }

  const openExpenseForm = (expense = null) => { setEditExpense(expense); setShowExpenseForm(true) }
  const closeExpenseForm = () => { setShowExpenseForm(false); setEditExpense(null) }

  return (
    <RationContext.Provider value={{
      showForm, editItem, showBudgetModal, setShowBudgetModal,
      openAddForm, openEditForm, closeForm,
      showExpenseForm, editExpense, openExpenseForm, closeExpenseForm,
    }}>
      {children}
    </RationContext.Provider>
  )
}

export const useRationContext = () => useContext(RationContext)
