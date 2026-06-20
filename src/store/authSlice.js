import { createSlice } from '@reduxjs/toolkit'

const getUsers = () => JSON.parse(localStorage.getItem('rationApp_users') || '[]')
const getSavedUser = () => JSON.parse(localStorage.getItem('rationApp_currentUser') || 'null')

const initialState = {
  currentUser: getSavedUser(),
  error: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    register: (state, action) => {
      const { name, email, password } = action.payload
      const users = getUsers()

      if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
        state.error = 'This email is already registered.'
        return
      }

      const newUser = { id: Date.now().toString(), name, email, password }
      users.push(newUser)
      localStorage.setItem('rationApp_users', JSON.stringify(users))

      const { password: _pw, ...safeUser } = newUser
      localStorage.setItem('rationApp_currentUser', JSON.stringify(safeUser))
      state.currentUser = safeUser
      state.error = null
    },

    login: (state, action) => {
      const { email, password } = action.payload
      const users = getUsers()
      const user = users.find(
        u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      )

      if (!user) {
        state.error = 'Invalid email or password.'
        return
      }

      const { password: _pw, ...safeUser } = user
      localStorage.setItem('rationApp_currentUser', JSON.stringify(safeUser))
      state.currentUser = safeUser
      state.error = null
    },

    logout: (state) => {
      localStorage.removeItem('rationApp_currentUser')
      state.currentUser = null
      state.error = null
    },

    clearError: (state) => {
      state.error = null
    },
  },
})

export const { register, login, logout, clearError } = authSlice.actions
export default authSlice.reducer
