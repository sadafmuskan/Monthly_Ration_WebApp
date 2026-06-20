import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Reports from './pages/Reports'
import Login from './pages/Login'
import Register from './pages/Register'
import { RationProvider } from './context/RationContext'
import { loadUserData, resetData } from './store/rationSlice'
import { loadExpenseData, resetExpenseData } from './store/expenseSlice'

export default function App() {
  const dispatch = useDispatch()
  const { currentUser } = useSelector(state => state.auth)

  useEffect(() => {
    if (currentUser) {
      const saved = JSON.parse(
        localStorage.getItem(`rationApp_data_${currentUser.id}`) || 'null'
      )
      dispatch(loadUserData(saved || { items: [], budget: 15000 }))
      dispatch(loadExpenseData(saved?.expenses || []))
    } else {
      dispatch(resetData())
      dispatch(resetExpenseData())
    }
  }, [currentUser?.id])

  return (
    <RationProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <div className="app">
                <Navbar />
                <main className="main-content">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/reports" element={<Reports />} />
                  </Routes>
                </main>
              </div>
            </ProtectedRoute>
          }
        />
      </Routes>
    </RationProvider>
  )
}
