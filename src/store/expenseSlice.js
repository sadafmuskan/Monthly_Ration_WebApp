import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  expenses: [],
}

const expenseSlice = createSlice({
  name: 'expense',
  initialState,
  reducers: {
    loadExpenseData: (state, action) => {
      state.expenses = action.payload || []
    },
    resetExpenseData: (state) => {
      state.expenses = []
    },
    addExpense: (state, action) => {
      state.expenses.push(action.payload)
    },
    updateExpense: (state, action) => {
      const index = state.expenses.findIndex(e => e.id === action.payload.id)
      if (index !== -1) state.expenses[index] = action.payload
    },
    deleteExpense: (state, action) => {
      state.expenses = state.expenses.filter(e => e.id !== action.payload)
    },
  },
})

export const {
  loadExpenseData, resetExpenseData,
  addExpense, updateExpense, deleteExpense,
} = expenseSlice.actions

export default expenseSlice.reducer
