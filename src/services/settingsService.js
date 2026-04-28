import axiosInstance from '../api/axiosInstance'

export const getSettingsApi = async () => {
  const response = await axiosInstance.get('/settings')
  return response.data
}

export const saveSettingsApi = async (settingsData) => {
  const response = await axiosInstance.put('/settings', settingsData)
  return response.data
}