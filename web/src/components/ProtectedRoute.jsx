import { Navigate } from 'react-router-dom'
import { getStoredUser, isAuthenticated } from '../services/authService'

function ProtectedRoute({ children, roles }) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />
  }

  const user = getStoredUser()

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />
  }

  return children
}

export default ProtectedRoute