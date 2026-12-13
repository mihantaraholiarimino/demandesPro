import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react'
import { useLocation } from 'react-router-dom'
import { getNotifications } from '../services/notificationService'

const NotificationContext = createContext({
  nonLues: 0,
  rafraichir: () => {},
})

export function NotificationProvider({ children }) {
  const [nonLues, setNonLues] = useState(0)
  const location = useLocation()

  const rafraichir = useCallback(async () => {
    try {
      const data = await getNotifications()
      setNonLues(data.non_lues)
    } catch {
      // Le compteur est secondaire : en cas d'erreur, on ne bloque rien
    }
  }, [])

  useEffect(() => {
    rafraichir()
  }, [location.pathname, rafraichir])

  return (
    <NotificationContext.Provider value={{ nonLues, rafraichir }}>
      {children}
    </NotificationContext.Provider>
  )
}

export function useNotifications() {
  return useContext(NotificationContext)
}