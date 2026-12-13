import api from './api'

export async function getDemandes(page = 1) {
  const { data } = await api.get('/demandes', { params: { page } })
  return data
}

export async function getDemande(id) {
  const { data } = await api.get(`/demandes/${id}`)
  return data
}

export async function soumettreDemande(id) {
  const { data } = await api.post(`/demandes/${id}/soumettre`)
  return data
}

export async function annulerDemande(id) {
  const { data } = await api.post(`/demandes/${id}/annuler`)
  return data
}

export async function getTypesDemande() {
  const { data } = await api.get('/types-demande')
  return data
}

export async function creerDemande(payload) {
  const { data } = await api.post('/demandes', payload)
  return data
}

export async function getDemandesATraiter() {
  const { data } = await api.get('/demandes-a-traiter')
  return data
}

export async function validerDemande(id, commentaire) {
  const { data } = await api.post(`/demandes/${id}/valider`, { commentaire })
  return data
}

export async function refuserDemande(id, commentaire) {
  const { data } = await api.post(`/demandes/${id}/refuser`, { commentaire })
  return data
}

export async function getStatistiques() {
  const { data } = await api.get('/statistiques')
  return data
}

export async function getNombreATraiter() {
  const data = await getDemandesATraiter()
  return Array.isArray(data) ? data.length : (data.total ?? data.data.length)
}