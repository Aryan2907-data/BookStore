import React from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useStore } from '../hooks/useStore'

// Frontend-only route protection (demo). Real protection must be enforced by the backend.
const ProtectedRoute = () => {
  const { user } = useStore()
  const location = useLocation()
  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />
  }
  return <Outlet />
}

export default ProtectedRoute
