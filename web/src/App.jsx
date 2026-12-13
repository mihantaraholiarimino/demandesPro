import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import NotFound from './pages/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import MainLayout from './layouts/MainLayout'
import Demandes from './pages/Demandes'
import DemandeDetail from './pages/DemandeDetail'
import NouvelleDemande from './pages/NouvelleDemande'
import DemandesATraiter from './pages/DemandeATraiter'
import { ROLES_TRAITEMENT } from './utils/roles'
import Notifications from './pages/Notifications'
import { NotificationProvider } from './context/NotificationContext'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />

      {/* <Route
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      > */}

      <Route
        element={
          <ProtectedRoute>
            <NotificationProvider>
              <MainLayout />
            </NotificationProvider>
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/demandes" element={<Demandes />} />
        <Route path="/demandes/nouvelle" element={<NouvelleDemande />} />
        <Route path="/demandes/:id" element={<DemandeDetail />} />
        <Route
          path="/a-traiter"
          element={
            <ProtectedRoute roles={ROLES_TRAITEMENT}>
              <DemandesATraiter />
            </ProtectedRoute>
          }
        />

        <Route path="/notifications" element={<Notifications />} />
        <Route path="*" element={<NotFound />} />
        
      </Route>
    </Routes>
  )
}

export default App