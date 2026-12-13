import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { getDemandes } from '../services/demandeService'
import DemandesTable from '../components/DemandesTable'
import Pagination from '../components/Pagination'

function Demandes() {
  const [demandes, setDemandes] = useState(null)
  const [error, setError] = useState('')
  const [page, setPage] = useState(1)

  useEffect(() => {
    getDemandes(page)
      .then((data) => setDemandes(data))
      .catch((err) => {
        console.error('Erreur chargement demandes :', err)
        setError(
          `Impossible de charger les demandes (code ${err.response?.status ?? 'réseau'})`,
        )
      })
  }, [page])

  return (
    <div className="space-y-6">
      {/* Titre + bouton */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">Mes demandes</h1>
          <p className="mt-1 text-muted">
            Consultez toutes vos demandes et suivez leur statut.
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

      {error && <p className="text-danger">{error}</p>}
      {!error && demandes === null && <p className="text-muted">Chargement...</p>}

      {!error &&
        demandes &&
        (demandes.data.length === 0 ? (
          <div className="rounded-xl border border-line bg-white p-10 text-center text-muted">
            Aucune demande pour le moment.
          </div>
        ) : (
          <>
            <DemandesTable demandes={demandes.data} />
            <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
              <span>
                {demandes.data.length} demande(s) affichée(s) sur {demandes.total}
              </span>
              <Pagination
                page={demandes.current_page}
                lastPage={demandes.last_page}
                onChange={setPage}
              />
            </div>
          </>
        ))}
    </div>
  )
}

export default Demandes