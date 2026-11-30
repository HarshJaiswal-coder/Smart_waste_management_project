import api from './axios'

export const createPickup = (data) => api.post('/pickups', data)
export const getMyPickups = (params) => api.get('/pickups/my-pickups', { params })
export const getAgentPickups = (params) => api.get('/pickups/agent-pickups', { params })
export const getPickupById = (id) => api.get(`/pickups/${id}`)
export const updatePickupStatus = (id, status) => api.patch(`/pickups/${id}/status`, { status })
export const updateWeight = (id, weightData) => api.patch(`/pickups/${id}/weight`, weightData)
export const uploadVerificationImages = (id, formData) =>
  api.post(`/pickups/${id}/images`, formData, { headers: { 'Content-Type': 'multipart/form-data' } })
