import { Link } from 'react-router-dom'
import {
  CalendarDays,
  Package,
  Wrench,
  ShoppingCart,
  FileText,
  ChevronRight,
} from 'lucide-react'
import StatutBadge from './StatutBadge'
import { formatDate } from '../utils/formatDate'
import { reference } from '../utils/reference'

const ICONES = {
  1: CalendarDays, // Congé
  2: Package, // Matériel
  3: Wrench, // Panne
  4: ShoppingCart, // Achat
}

// const reference = (demande) =>
//   `DEM-${new Date(demande.created_at).getFullYear()}-${String(demande.id).padStart(3, '0')}`

function DemandesTable({ demandes, avecDemandeur = false, integre = false }) {
  return (
    <div
      className={
        integre
          ? 'overflow-x-auto border-t border-line'
          : 'overflow-x-auto rounded-xl border border-line bg-white'
      }
    >
      <table className="w-full text-left text-sm">
        <thead className="border-b border-line bg-page text-xs text-muted">
          <tr>
            <th className="px-6 py-3 font-medium">Demande</th>
            {avecDemandeur && <th className="px-6 py-3 font-medium">Demandeur</th>}
            <th className="px-6 py-3 font-medium">Catégorie</th>
            <th className="px-6 py-3 font-medium">Statut</th>
            <th className="px-6 py-3 font-medium">Date de création</th>
            <th className="w-12 px-6 py-3" />
          </tr>
        </thead>

        <tbody className="divide-y divide-line">
          {demandes.map((demande) => {
            const Icone = ICONES[demande.type_demande_id] ?? FileText

            return (
              <tr key={demande.id} className="hover:bg-page">
                <td className="px-6 py-4">
                  <Link to={`/demandes/${demande.id}`} className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-page text-muted">
                      <Icone size={18} />
                    </span>
                    <span>
                      <span className="block font-medium text-ink">{demande.objet}</span>
                      <span className="block text-xs text-muted">{reference(demande)}</span>
                    </span>
                  </Link>
                </td>

                {avecDemandeur && (
                  <td className="px-6 py-4 text-muted">
                    {demande.demandeur
                      ? `${demande.demandeur.prenom} ${demande.demandeur.nom}`
                      : '—'}
                  </td>
                )}

                <td className="px-6 py-4 text-muted">{demande.type?.libelle}</td>

                <td className="px-6 py-4">
                  <StatutBadge statut={demande.statut} />
                </td>

                <td className="whitespace-nowrap px-6 py-4 text-muted">
                  {formatDate(demande.created_at)}
                </td>

                <td className="px-6 py-4 text-right">
                  <Link
                    to={`/demandes/${demande.id}`}
                    aria-label="Voir la demande"
                    className="text-muted"
                  >
                    <ChevronRight size={18} />
                  </Link>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default DemandesTable