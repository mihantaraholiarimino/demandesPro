import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Plus,
  ArrowRight,
  Files,
  PencilLine,
  Clock,
  CircleCheck,
  CalendarDays,
} from 'lucide-react'
import { getStoredUser } from '../services/authService'
import { getStatistiques, getDemandes, getNombreATraiter } from '../services/demandeService'
import StatCard from '../components/StatCard'
import DemandesTable from '../components/DemandesTable'
import { ROLES_TRAITEMENT } from '../utils/roles'
import { getMonSolde } from '../services/soldeService'

function Dashboard() {
  const user = getStoredUser()
  const [stats, setStats] = useState(null)
  const [statsError, setStatsError] = useState('')
  const [recentes, setRecentes] = useState(null)
  const [recentesError, setRecentesError] = useState('')
  const peutTraiter = ROLES_TRAITEMENT.includes(user?.role)
  const [aTraiter, setATraiter] = useState(null)
  const [solde, setSolde] = useState(null)

  useEffect(() => {
    getStatistiques()
      .then((data) => setStats(data))
      .catch((err) => {
        console.error('Erreur statistiques :', err)
        setStatsError(
          `Impossible de charger les statistiques (code ${err.response?.status ?? 'réseau'})`,
        )
      })
  }, [])

  useEffect(() => {
    getDemandes()
      .then((data) => setRecentes(data))
      .catch((err) => {
        console.error('Erreur demandes récentes :', err)
        setRecentesError(
          `Impossible de charger les demandes (code ${err.response?.status ?? 'réseau'})`,
        )
      })
  }, [])

  useEffect(() => {
    if (!peutTraiter) return

    getNombreATraiter()
      .then((nombre) => setATraiter(nombre))
      .catch((err) => console.error('Erreur demandes à traiter :', err))
  }, [peutTraiter])

  useEffect(() => {
    getMonSolde()
      .then((data) => setSolde(data))
      .catch((err) => console.error('Erreur solde :', err))
  }, [])

  return (
    <div className="space-y-6">
      {/* Titre + bouton */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">Tableau de bord</h1>
          <p className="mt-1 text-muted">
            Retrouvez vos demandes et suivez leur avancement en un coup d’œil.
          </p>
        </div>
        <Link
          to="/demandes/nouvelle"
          className="flex items-center gap-2 rounded-lg bg-primary px-5 py-3 font-semibold text-white hover:opacity-90"
        >
          <Plus size={18} />
          Nouvelle demande
        </Link>
      </div>

      {/* Bandeau de bienvenue */}
      <section className="rounded-xl bg-primary-soft p-6">
        <h2 className="text-2xl font-semibold text-primary">
          Bonjour {user?.prenom}, bienvenue dans votre espace.
        </h2>

        {peutTraiter &&
          aTraiter !== null &&
          (aTraiter === 0 ? (
            <p className="mt-2 text-muted">Aucune demande à traiter pour le moment.</p>
          ) : (
            <>
              <p className="mt-2 text-muted">
                Vous avez {aTraiter} demande{aTraiter > 1 ? 's' : ''} à traiter.
              </p>
              <Link
                to="/a-traiter"
                className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary"
              >
                Voir les demandes à traiter
                <ArrowRight size={16} />
              </Link>
            </>
          ))}
      </section>

      {/* Cartes de statistiques */}
      <section>
        {statsError && <p className="text-danger">{statsError}</p>}
        {!statsError && stats === null && (
          <p className="text-muted">Chargement des statistiques...</p>
        )}

        {stats && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              titre="Total de mes demandes"
              valeur={stats.total}
              description="Toutes vos demandes"
              icone={Files}
              couleur="primary"
            />
            <StatCard
              titre="Brouillons"
              valeur={stats.par_statut.brouillon}
              description="Pas encore soumises"
              icone={PencilLine}
              couleur="neutre"
            />
            <StatCard
              titre="En attente"
              valeur={stats.par_statut.en_attente}
              description="En attente de validation"
              icone={Clock}
              couleur="attente"
            />
            <StatCard
              titre="Terminées"
              valeur={
                stats.par_statut.validee +
                stats.par_statut.refusee +
                stats.par_statut.annulee
              }
              description="Demandes clôturées"
              icone={CircleCheck}
              couleur="succes"
            />

            {solde && (
              <StatCard
                titre="Solde de congés"
                valeur={`${solde.jours_restants} / ${solde.jours_alloues}`}
                description={`Jours restants en ${solde.annee}`}
                icone={CalendarDays}
                couleur="primary"
              />
            )}
          </div>
        )}
      </section>

      {/* Mes demandes récentes */}
      <section className="rounded-xl border border-line bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 px-6 py-5">
          <div>
            <h2 className="text-lg font-semibold">Mes demandes récentes</h2>
            <p className="text-sm text-muted">Les dernières nouvelles de vos démarches.</p>
          </div>
          <Link
            to="/demandes"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
          >
            Voir toutes mes demandes
            <ArrowRight size={16} />
          </Link>
        </div>

        {recentesError && <p className="px-6 pb-5 text-danger">{recentesError}</p>}
        {!recentesError && recentes === null && (
          <p className="px-6 pb-5 text-muted">Chargement des demandes...</p>
        )}

        {recentes &&
          (recentes.data.length === 0 ? (
            <p className="border-t border-line px-6 py-5 text-muted">
              Aucune demande pour le moment.
            </p>
          ) : (
            <>
              <DemandesTable demandes={recentes.data.slice(0, 5)} integre />
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-6 py-3 text-xs text-muted">
                <span>
                  {Math.min(5, recentes.data.length)} dernière(s) demande(s) sur{' '}
                  {recentes.total}
                </span>
                <span>Les plus récentes d’abord</span>
              </div>
            </>
          ))}
      </section>
    </div>
  )
}

export default Dashboard