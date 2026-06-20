import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
  budget: 15000,
  searchQuery: '',
  filterCategory: 'All',
  selectedMonth: new Date().toISOString().slice(0, 7),
}

const rationSlice = createSlice({
  name: 'ration',
  initialState,
  reducers: {
    loadUserData: (state, action) => {
      state.items = action.payload?.items || []
      state.budget = action.payload?.budget ?? 15000
    },
    resetData: (state) => {
      state.items = []
      state.budget = 15000
      state.searchQuery = ''
      state.filterCategory = 'All'
    },
    addItem: (state, action) => {
      state.items.push(action.payload)
    },
    updateItem: (state, action) => {
      const index = state.items.findIndex(item => item.id === action.payload.id)
      if (index !== -1) state.items[index] = action.payload
    },
    deleteItem: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload)
    },
    setBudget: (state, action) => {
      state.budget = Number(action.payload)
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload
    },
    setFilterCategory: (state, action) => {
      state.filterCategory = action.payload
    },
    setSelectedMonth: (state, action) => {
      state.selectedMonth = action.payload
    },
  },
})

export const {
  loadUserData, resetData, addItem, updateItem, deleteItem,
  setBudget, setSearchQuery, setFilterCategory, setSelectedMonth,
} = rationSlice.actions

export default rationSlice.reducer
