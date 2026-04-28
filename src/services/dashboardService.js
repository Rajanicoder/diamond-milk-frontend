import axiosInstance from '../api/axiosInstance'

export const getDashboardSummaryApi = async () => {
  const response = await axiosInstance.get('/dashboard/summary')
  return response.data
}

export const getDashboardChartApi = async () => {
  const response = await axiosInstance.get('/dashboard/chart')
  return response.data
}