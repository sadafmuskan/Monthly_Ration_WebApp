import { Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function ProtectedRoute({ children }) {
  const { currentUser } = useSelector(state => state.auth)
  if (!currentUser) return <Navigate to="/login" replace />
  return children
}
