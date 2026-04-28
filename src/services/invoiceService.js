import axiosInstance from '../api/axiosInstance'

export const getInvoiceSummaryApi = async (month, year) => {
  const response = await axiosInstance.get(`/invoices/summary?month=${month}&year=${year}`)
  return response.data
}

export const getInvoiceTableApi = async (month, year) => {
  const response = await axiosInstance.get(`/invoices/table?month=${month}&year=${year}`)
  return response.data
}