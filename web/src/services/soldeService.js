import api from './api'

export async function getMonSolde() {
  const { data } = await api.get('/mon-solde')
  return data
}