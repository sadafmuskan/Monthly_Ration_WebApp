import { configureStore } from '@reduxjs/toolkit'
import rationReducer from './rationSlice'
import authReducer from './authSlice'
import expenseReducer from './expenseSlice'

const store = configureStore({
  reducer: {
    ration: rationReducer,
    auth: authReducer,
    expense: expenseReducer,
  },
})

store.subscribe(() => {
  const { items, budget } = store.getState().ration
  const { expenses } = store.getState().expense
  const { currentUser } = store.getState().auth
  if (currentUser) {
    localStorage.setItem(
      `rationApp_data_${currentUser.id}`,
      JSON.stringify({ items, budget, expenses })
    )
  }
})

export default store
