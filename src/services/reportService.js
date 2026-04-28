import axiosInstance from '../api/axiosInstance'

export const getReportsSummaryApi = async (month, year) => {
  const response = await axiosInstance.get(`/reports/summary?month=${month}&year=${year}`)
  return response.data
}

export const getShopWiseReportApi = async (month, year) => {
  const response = await axiosInstance.get(`/reports/shop-wise?month=${month}&year=${year}`)
  return response.data
}