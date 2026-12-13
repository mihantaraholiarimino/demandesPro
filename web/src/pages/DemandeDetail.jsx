import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import {
  getDemande,
  soumettreDemande,
  annulerDemande,
  validerDemande,
  refuserDemande,
} from '../services/demandeService'
import { getStoredUser } from '../services/authService'
import StatutBadge from '../components/StatutBadge'
import { formatDate } from '../utils/formatDate'
import { ROLES_TRAITEMENT } from '../utils/roles'
import { reference } from '../utils/reference'
import HistoriqueDemande from '../components/HistoriqueDemande'

function DemandeDetail() {
  const { id } = useParams()
  const [demande, setDemande] = useState(null)
  const [error, setError] = useState('')
  const [actionError, setActionError] = useState('')
  const [actionEnCours, setActionEnCours] = useState(false)
  const [commentaire, setCommentaire] = useState('')

  useEffect(() => {
    getDemande(id)
      .then((data) => setDemande(data))
      .catch((err) => {
        const code = err.response?.status
        if (code === 404) {
          setError('Demande introuvable')
        } else if (code === 403) {
          setError("Vous n'avez pas accès à cette demande")
        } else {
          setError(`Impossible de charger la demande (code ${code ?? 'réseau'})`)
        }
      })
  }, [id])

  const executer = async (action, confirmation) => {
    if (confirmation && !window.confirm(confirmation)) return

    setActionError('')
    setActionEnCours(true)

    try {
      await action(id)
      const demandeMiseAJour = await getDemande(id)
      setDemande(demandeMiseAJour)
      setCommentaire('')
    } catch (err) {
      setActionError(err.response?.data?.message ?? "L'action a échoué")
    } finally {
      setActionEnCours(false)
    }
  }

  const valider = () =>
    executer((demandeId) => validerDemande(demandeId, commentaire))

  const refuser = () => {
    if (commentaire.trim() === '') {
      setActionError('Un commentaire est obligatoire pour refuser une demande.')
      return
    }
    executer(
      (demandeId) => refuserDemande(demandeId, commentaire),
      'Voulez-vous vraiment refuser cette demande ?',
    )
  }

  const lienRetour = (
    <Link
      to="/demandes"
      className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-primary"
    >
      <ArrowLeft size={16} />
      Retour à mes demandes
    </Link>
  )

  if (error) {
    return (
      <div className="space-y-4">
        {lienRetour}
        <p className="rounded-lg bg-danger-soft px-4 py-3 text-danger">{error}</p>
      </div>
    )
  }

  if (demande === null) {
    return <p className="text-muted">Chargement...</p>
  }

  const user = getStoredUser()
  const estProprietaire = user?.id === demande.demandeur_id
  const peutTraiter =
    !estProprietaire &&
    ROLES_TRAITEMENT.includes(user?.role) &&
    demande.statut === 'en_attente'

  const champs = [
    {
      label: 'Demandeur',
      valeur: demande.demandeur
        ? `${demande.demandeur.prenom} ${demande.demandeur.nom}`
        : null,
    },
    { label: 'Catégorie', valeur: demande.type?.libelle },
    { label: 'Description', valeur: demande.description },
    {
      label: 'Date de début',
      valeur: demande.date_debut ? formatDate(demande.date_debut) : null,
    },
    {
      label: 'Date de fin',
      valeur: demande.date_fin ? formatDate(demande.date_fin) : null,
    },
    { label: 'Quantité', valeur: demande.quantite },
    {
      label: 'Montant estimé',
      valeur:
        demande.montant_estime != null
          ? Number(demande.montant_estime).toLocaleString('fr-FR')
          : null,
    },
    { label: 'Urgence', valeur: demande.urgence },
    { label: 'Date de création', valeur: formatDate(demande.created_at) },
  ].filter((champ) => champ.valeur !== null && champ.valeur !== undefined)

  return (
    <div className="space-y-6">
      {lienRetour}

      {/* Titre, statut et actions du propriétaire */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-semibold">{demande.objet}</h1>
            <StatutBadge statut={demande.statut} />
          </div>
          <p className="mt-1 text-sm text-muted">{reference(demande)}</p>
        </div>

        {estProprietaire && (
          <div className="flex flex-wrap gap-3">
            {demande.statut === 'brouillon' && (
              <button
                onClick={() => executer(soumettreDemande)}
                disabled={actionEnCours}
                className="rounded-lg bg-primary px-5 py-2.5 font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Soumettre
              </button>
            )}

            {['brouillon', 'en_attente'].includes(demande.statut) && (
              <button
                onClick={() =>
                  executer(
                    annulerDemande,
                    'Voulez-vous vraiment annuler cette demande ?',
                  )
                }
                disabled={actionEnCours}
                className="rounded-lg border border-line bg-white px-5 py-2.5 font-semibold text-danger hover:bg-danger-soft disabled:cursor-not-allowed disabled:opacity-50"
              >
                Annuler la demande
              </button>
            )}
          </div>
        )}
      </div>

      {actionError && (
        <p className="rounded-lg bg-danger-soft px-4 py-3 text-sm text-danger">
          {actionError}
        </p>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* Informations */}
          <section className="rounded-xl border border-line bg-white p-6">
            <h2 className="text-lg font-semibold">Informations</h2>
            <dl className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {champs.map((champ) => (
                <div
                  key={champ.label}
                  className={champ.label === 'Description' ? 'sm:col-span-2' : ''}
                >
                  <dt className="text-sm text-muted">{champ.label}</dt>
                  <dd
                    className={`mt-1 font-medium ${
                      champ.label === 'Description' ? 'whitespace-pre-line' : ''
                    } ${champ.label === 'Urgence' ? 'capitalize' : ''}`}
                  >
                    {champ.valeur}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Traitement par le responsable */}
          {peutTraiter && (
            <section className="rounded-xl border border-line bg-white p-6">
              <h2 className="text-lg font-semibold">Traiter cette demande</h2>
              <label htmlFor="commentaire" className="mt-4 block text-sm text-muted">
                Commentaire (obligatoire pour un refus)
              </label>
              <textarea
                id="commentaire"
                maxLength={500}
                rows={4}
                value={commentaire}
                onChange={(e) => setCommentaire(e.target.value)}
                className="mt-2 w-full rounded-lg border border-line p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  onClick={valider}
                  disabled={actionEnCours}
                  className="rounded-lg bg-succes px-5 py-2.5 font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Valider
                </button>
                <button
                  onClick={refuser}
                  disabled={actionEnCours}
                  className="rounded-lg bg-danger px-5 py-2.5 font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Refuser
                </button>
              </div>
            </section>
          )}
        </div>

        <HistoriqueDemande historiques={demande.historiques ?? []} />
      </div>
    </div>
  )
}

export default DemandeDetail