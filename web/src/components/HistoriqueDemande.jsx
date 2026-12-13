import StatutBadge from './StatutBadge'
import { formatDateHeure } from '../utils/formatDate'

function HistoriqueDemande({ historiques }) {
  return (
    <section className="h-fit rounded-xl border border-line bg-white p-6">
      <h2 className="text-lg font-semibold">Historique</h2>

      {historiques.length === 0 ? (
        <p className="mt-4 text-sm text-muted">Aucun historique pour cette demande.</p>
      ) : (
        <ol className="mt-5 space-y-6 border-l border-line pl-6">
          {historiques.map((historique) => (
            <li key={historique.id} className="relative">
              <span className="absolute -left-7 top-1.5 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-white" />

              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <StatutBadge statut={historique.nouveau_statut} />
                <span className="text-sm text-muted">
                  par{' '}
                  {historique.auteur
                    ? `${historique.auteur.prenom} ${historique.auteur.nom}`
                    : '—'}
                </span>
              </div>

              <p className="mt-1 text-xs text-muted">
                {formatDateHeure(historique.created_at)}
              </p>

              {historique.commentaire && (
                <p className="mt-2 rounded-lg bg-page p-3 text-sm">
                  {historique.commentaire}
                </p>
              )}
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}

export default HistoriqueDemande