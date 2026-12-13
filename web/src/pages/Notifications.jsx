import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Bell, Check, CheckCheck, ArrowRight } from 'lucide-react'
import {
  getNotifications,
  marquerNotificationLue,
  toutMarquerLu,
} from '../services/notificationService'
import { formatDate } from '../utils/formatDate'
import { useNotifications } from '../context/NotificationContext'

function Notifications() {
  const [reponse, setReponse] = useState(null)
  const [error, setError] = useState('')
  const [actionEnCours, setActionEnCours] = useState(false)
  const { rafraichir } = useNotifications()

  const messageErreur = (err) =>
    `Impossible de charger les notifications (code ${err.response?.status ?? 'réseau'})`

  useEffect(() => {
    getNotifications()
      .then((data) => setReponse(data))
      .catch((err) => {
        console.error('Erreur notifications :', err)
        setError(messageErreur(err))
      })
  }, [])

  const executer = async (action) => {
    setActionEnCours(true)
    try {
      await action()
      setReponse(await getNotifications())
      rafraichir()
    } catch (err) {
      console.error('Erreur notifications :', err)
      setError(messageErreur(err))
    } finally {
      setActionEnCours(false)
    }
  }

  const liste = reponse?.notifications.data
  const nonLues = reponse?.non_lues

  return (
    <div className="max-w-3xl space-y-6">
      {/* Titre + action globale */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">Notifications</h1>
          <p className="mt-1 text-muted">
            {reponse
              ? nonLues === 0
                ? 'Aucune notification non lue.'
                : `${nonLues} notification(s) non lue(s)`
              : 'Suivez l’avancement de vos demandes.'}
          </p>
        </div>

        {nonLues > 0 && (
          <button
            onClick={() => executer(toutMarquerLu)}
            disabled={actionEnCours}
            className="flex items-center gap-2 rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-semibold hover:bg-page disabled:cursor-not-allowed disabled:opacity-50"
          >
            <CheckCheck size={16} />
            Tout marquer comme lu
          </button>
        )}
      </div>

      {error && (
        <p className="rounded-lg bg-danger-soft px-4 py-3 text-danger">{error}</p>
      )}
      {!error && reponse === null && <p className="text-muted">Chargement...</p>}

      {liste &&
        (liste.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-xl border border-line bg-white p-10 text-center text-muted">
            <Bell size={28} />
            Aucune notification pour le moment.
          </div>
        ) : (
          <ul className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-white">
            {liste.map((notification) => (
              <li
                key={notification.id}
                className={`flex items-start gap-4 px-6 py-4 ${
                  notification.lue ? '' : 'bg-primary-soft/50'
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                    notification.lue
                      ? 'bg-neutre-soft text-muted'
                      : 'bg-primary-soft text-primary'
                  }`}
                >
                  <Bell size={18} />
                </span>

                <div className="min-w-0 flex-1">
                  <p className={notification.lue ? 'text-muted' : 'font-medium'}>
                    {notification.message}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    {formatDate(notification.created_at)}
                  </p>

                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                    <Link
                      to={`/demandes/${notification.demande_id}`}
                      className="inline-flex items-center gap-1 font-semibold text-primary"
                    >
                      Voir la demande
                      <ArrowRight size={14} />
                    </Link>

                    {!notification.lue && (
                      <button
                        onClick={() =>
                          executer(() => marquerNotificationLue(notification.id))
                        }
                        disabled={actionEnCours}
                        className="inline-flex items-center gap-1 font-medium text-muted hover:text-ink disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <Check size={14} />
                        Marquer comme lue
                      </button>
                    )}
                  </div>
                </div>

                {!notification.lue && (
                  <span
                    title="Non lue"
                    className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-primary"
                  />
                )}
              </li>
            ))}
          </ul>
        ))}
    </div>
  )
}

export default Notifications