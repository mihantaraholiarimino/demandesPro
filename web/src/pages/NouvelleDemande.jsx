import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CalendarDays } from 'lucide-react'
import { getTypesDemande, creerDemande } from '../services/demandeService'
import { getMonSolde } from '../services/soldeService'

const CHAMPS_PAR_TYPE = {
  Congé: ['date_debut', 'date_fin'],
  Matériel: ['quantite'],
  Panne: ['urgence'],
  Achat: ['quantite', 'montant_estime'],
}

const VALEURS_INITIALES = {
  type_demande_id: '',
  objet: '',
  description: '',
  date_debut: '',
  date_fin: '',
  quantite: '',
  urgence: '',
  montant_estime: '',
}

const labelClasses = 'block text-sm font-medium'
const champClasses =
  'mt-2 w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary'

function NouvelleDemande() {
  const navigate = useNavigate()
  const [types, setTypes] = useState(null)
  const [erreurChargement, setErreurChargement] = useState('')
  const [form, setForm] = useState(VALEURS_INITIALES)
  const [erreurs, setErreurs] = useState([])
  const [envoiEnCours, setEnvoiEnCours] = useState(false)
  const [solde, setSolde] = useState(null)

  useEffect(() => {
    getTypesDemande()
      .then((data) => setTypes(data))
      .catch(() =>
        setErreurChargement('Impossible de charger les types de demande'),
      )
  }, [])

  useEffect(() => {
    getMonSolde()
      .then((data) => setSolde(data))
      .catch((err) => console.error('Erreur solde :', err))
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const typeChoisi = types?.find(
    (type) => type.id === Number(form.type_demande_id),
  )
  const champsActifs = CHAMPS_PAR_TYPE[typeChoisi?.libelle] ?? []
  const affiche = (champ) => champsActifs.includes(champ)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErreurs([])
    setEnvoiEnCours(true)

    const payload = {
      type_demande_id: form.type_demande_id,
      objet: form.objet,
      description: form.description,
    }
    champsActifs.forEach((champ) => {
      payload[champ] = form[champ]
    })

    try {
      const demande = await creerDemande(payload)
      navigate(`/demandes/${demande.id}`)
    } catch (err) {
      const erreursServeur = err.response?.data?.errors
      if (erreursServeur) {
        setErreurs(Object.values(erreursServeur).flat())
      } else {
        setErreurs([err.response?.data?.message ?? 'La création a échoué'])
      }
    } finally {
      setEnvoiEnCours(false)
    }
  }

  if (erreurChargement) {
    return <p className="text-danger">{erreurChargement}</p>
  }

  if (types === null) {
    return <p className="text-muted">Chargement...</p>
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Nouvelle demande</h1>
        <p className="mt-1 text-muted">
          Renseignez les informations de votre demande. Elle sera enregistrée en
          brouillon, vous pourrez ensuite la soumettre.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-xl border border-line bg-white p-6"
      >
        <div>
          <label htmlFor="type_demande_id" className={labelClasses}>
            Type de demande
          </label>
          <select
            id="type_demande_id"
            name="type_demande_id"
            value={form.type_demande_id}
            onChange={handleChange}
            required
            className={champClasses}
          >
            <option value="">-- Choisir un type --</option>
            {types.map((type) => (
              <option key={type.id} value={type.id}>
                {type.libelle}
              </option>
            ))}
          </select>
        </div>

        {typeChoisi?.libelle === 'Congé' && solde && (
          <p className="flex items-center gap-3 rounded-lg bg-primary-soft px-4 py-3 text-sm text-primary">
            <CalendarDays size={18} className="shrink-0" />
            <span>
              Solde de congés : {solde.jours_restants} jour(s) restant(s) sur{' '}
              {solde.jours_alloues} en {solde.annee}.
            </span>
          </p>
        )}

        <div>
          <label htmlFor="objet" className={labelClasses}>
            Objet
          </label>
          <input
            id="objet"
            name="objet"
            type="text"
            maxLength={100}
            value={form.objet}
            onChange={handleChange}
            required
            className={champClasses}
          />
        </div>

        <div>
          <label htmlFor="description" className={labelClasses}>
            Description <span className="font-normal text-muted">(facultative)</span>
          </label>
          <textarea
            id="description"
            name="description"
            rows={4}
            maxLength={500}
            value={form.description}
            onChange={handleChange}
            className={champClasses}
          />
        </div>

        {/* Champs qui dépendent du type choisi */}
        <div className="grid gap-5 sm:grid-cols-2">
          {affiche('date_debut') && (
            <div>
              <label htmlFor="date_debut" className={labelClasses}>
                Date de début
              </label>
              <input
                id="date_debut"
                name="date_debut"
                type="date"
                value={form.date_debut}
                onChange={handleChange}
                required
                className={champClasses}
              />
            </div>
          )}

          {affiche('date_fin') && (
            <div>
              <label htmlFor="date_fin" className={labelClasses}>
                Date de fin
              </label>
              <input
                id="date_fin"
                name="date_fin"
                type="date"
                value={form.date_fin}
                onChange={handleChange}
                required
                className={champClasses}
              />
            </div>
          )}

          {affiche('quantite') && (
            <div>
              <label htmlFor="quantite" className={labelClasses}>
                Quantité
              </label>
              <input
                id="quantite"
                name="quantite"
                type="number"
                min="1"
                step="1"
                value={form.quantite}
                onChange={handleChange}
                required
                className={champClasses}
              />
            </div>
          )}

          {affiche('montant_estime') && (
            <div>
              <label htmlFor="montant_estime" className={labelClasses}>
                Montant estimé
              </label>
              <input
                id="montant_estime"
                name="montant_estime"
                type="number"
                min="0"
                step="0.01"
                value={form.montant_estime}
                onChange={handleChange}
                required
                className={champClasses}
              />
            </div>
          )}

          {affiche('urgence') && (
            <div>
              <label htmlFor="urgence" className={labelClasses}>
                Urgence
              </label>
              <select
                id="urgence"
                name="urgence"
                value={form.urgence}
                onChange={handleChange}
                required
                className={champClasses}
              >
                <option value="">-- Choisir --</option>
                <option value="faible">Faible</option>
                <option value="moyenne">Moyenne</option>
                <option value="haute">Haute</option>
              </select>
            </div>
          )}
        </div>

        {erreurs.length > 0 && (
          <ul className="list-disc space-y-1 rounded-lg bg-danger-soft py-3 pl-9 pr-4 text-sm text-danger">
            {erreurs.map((message) => (
              <li key={message}>{message}</li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="submit"
            disabled={envoiEnCours}
            className="rounded-lg bg-primary px-5 py-2.5 font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {envoiEnCours ? 'Création...' : 'Créer la demande'}
          </button>
          <Link
            to="/demandes"
            className="rounded-lg border border-line bg-white px-5 py-2.5 font-semibold hover:bg-page"
          >
            Annuler
          </Link>
        </div>
      </form>
    </div>
  )
}

export default NouvelleDemande