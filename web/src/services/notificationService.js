import api from './api'

export async function getNotifications() {
  const { data } = await api.get('/notifications')
  return data
}

export async function marquerNotificationLue(id) {
  const { data } = await api.post(`/notifications/${id}/lue`)
  return data
}

export async function toutMarquerLu() {
  const { data } = await api.post('/notifications/tout-lire')
  return data
}