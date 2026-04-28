import axiosInstance from '../api/axiosInstance'

export const getLedgerSummaryApi = async (month, year) => {
  const response = await axiosInstance.get(`/ledger/summary?month=${month}&year=${year}`)
  return response.data
}

export const getLedgerTableApi = async (month, year) => {
  const response = await axiosInstance.get(`/ledger/table?month=${month}&year=${year}`)
  return response.data
}