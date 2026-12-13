import { useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import {
  Bell,
  LogOut,
  Menu,
  LayoutDashboard,
  Files,
  CirclePlus,
  Inbox,
  CircleHelp,
  ArrowUpRight,
} from 'lucide-react'
import { getStoredUser, logout } from '../services/authService'
import { ROLES_TRAITEMENT } from '../utils/roles'
import { useNotifications } from '../context/NotificationContext'

const lienClasses = ({ isActive }) =>
  `flex items-center gap-3 rounded-lg px-4 py-3 font-medium ${
    isActive ? 'bg-primary-soft text-primary' : 'text-muted hover:bg-page'
  }`

function MainLayout() {
  const navigate = useNavigate()
  const user = getStoredUser()
  const { nonLues } = useNotifications()
  const [menuOuvert, setMenuOuvert] = useState(false)

  const initiales = `${user?.prenom?.[0] ?? ''}${user?.nom?.[0] ?? ''}`.toUpperCase()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-page text-ink">
      <header className="flex h-16 items-center justify-between border-b border-line bg-white px-4 sm:px-8 lg:h-22">
        {/* Bouton menu (mobile) + logo */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMenuOuvert(true)}
            aria-label="Ouvrir le menu"
            aria-expanded={menuOuvert}
            className="rounded-lg p-2 hover:bg-page lg:hidden"
          >
            <Menu size={22} />
          </button>

          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-xl font-bold text-white">
            D
          </div>
          <span className="hidden text-2xl font-normal sm:inline">DemandesPro</span>
        </div>

        {/* Zone utilisateur */}
        <div className="flex items-center gap-3 sm:gap-5">
          <NavLink
            to="/notifications"
            aria-label="Notifications"
            className="flex items-center gap-2"
          >
            <Bell size={20} />
            {nonLues > 0 && (
              <span className="font-semibold text-primary">({nonLues})</span>
            )}
          </NavLink>

          <div className="hidden h-8 w-px bg-line sm:block" />

          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-soft text-sm font-semibold text-primary">
              {initiales}
            </span>
            <span className="hidden font-medium sm:inline">
              {user?.prenom} {user?.nom}
            </span>
          </div>

          <button
            onClick={handleLogout}
            aria-label="Déconnexion"
            className="flex items-center gap-2 rounded-lg border border-line px-3 py-2.5 font-semibold hover:bg-page sm:px-4"
          >
            <LogOut size={18} />
            <span className="hidden sm:inline">Déconnexion</span>
          </button>
        </div>
      </header>

      <div className="flex min-h-[calc(100vh-4rem)] lg:min-h-[calc(100vh-5.5rem)]">
        {/* Fond assombri derrière le tiroir (mobile) */}
        {menuOuvert && (
          <div
            className="fixed inset-0 z-30 bg-ink/40 lg:hidden"
            onClick={() => setMenuOuvert(false)}
          />
        )}

        <aside
          className={`fixed inset-y-0 left-0 z-40 flex w-62 shrink-0 flex-col overflow-y-auto border-r border-line bg-white p-4 transition-transform lg:static lg:z-auto lg:translate-x-0 lg:overflow-visible ${
            menuOuvert ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <p className="px-2 pb-3 pt-2 text-xs font-semibold tracking-widest text-muted">
            VOTRE ESPACE
          </p>

          <nav className="flex flex-col gap-2" onClick={() => setMenuOuvert(false)}>
            <NavLink to="/dashboard" className={lienClasses}>
              <LayoutDashboard size={20} />
              Tableau de bord
            </NavLink>
            <NavLink to="/demandes" end className={lienClasses}>
              <Files size={20} />
              Mes demandes
            </NavLink>
            <NavLink to="/demandes/nouvelle" className={lienClasses}>
              <CirclePlus size={20} />
              Nouvelle demande
            </NavLink>
            {ROLES_TRAITEMENT.includes(user?.role) && (
              <NavLink to="/a-traiter" className={lienClasses}>
                <Inbox size={20} />
                Demandes à traiter
              </NavLink>
            )}
          </nav>

          <div className="mt-auto">
            <div className="rounded-xl bg-page p-4">
              <CircleHelp size={22} className="text-primary" />
              <p className="mt-3 font-semibold">Besoin d’un coup de main ?</p>
              <p className="mt-2 text-sm text-muted">
                Retrouvez les réponses à vos questions dans notre guide.
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                Consulter le guide
                <ArrowUpRight size={14} />
              </span>
            </div>

            <p className="mt-4 border-t border-line pt-4 text-xs text-muted">
              © 2026 DemandesPro
            </p>
          </div>
        </aside>

        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default MainLayout