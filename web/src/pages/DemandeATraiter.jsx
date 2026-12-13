import { useEffect, useState } from 'react'
import { Inbox } from 'lucide-react'
import { getDemandesATraiter } from '../services/demandeService'
import DemandesTable from '../components/DemandesTable'

function DemandesATraiter() {
  const [reponse, setReponse] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    getDemandesATraiter()
      .then((data) => setReponse(data))
      .catch((err) => {
        console.error('Erreur chargement demandes à traiter :', err)
        setError(
          `Impossible de charger les demandes (code ${err.response?.status ?? 'réseau'})`,
        )
      })
  }, [])

  // L'API peut renvoyer un tableau simple ou une page { data: [...] }
  const liste = reponse === null ? null : Array.isArray(reponse) ? reponse : reponse.data

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Demandes à traiter</h1>
        <p className="mt-1 text-muted">
          Les demandes en attente de votre décision, des plus anciennes aux plus récentes.
        </p>
      </div>

      {error && <p className="text-danger">{error}</p>}
      {!error && liste === null && <p className="text-muted">Chargement...</p>}

      {!error &&
        liste &&
        (liste.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-xl border border-line bg-white p-10 text-center text-muted">
            <Inbox size={28} />
            Aucune demande à traiter pour le moment.
          </div>
        ) : (
          <>
            <DemandesTable demandes={liste} avecDemandeur />
            <p className="text-sm text-muted">{liste.length} demande(s) à traiter</p>
          </>
        ))}
    </div>
  )
}

export default DemandesATraiter