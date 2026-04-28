import axiosInstance from '../api/axiosInstance'

export const getAllSalesmenApi = async () => {
  const response = await axiosInstance.get('/salesmen')
  return response.data
}

export const createSalesmanApi = async (salesmanData) => {
  const response = await axiosInstance.post('/salesmen', salesmanData)
  return response.data
}

export const updateSalesmanApi = async (id, salesmanData) => {
  const response = await axiosInstance.put(`/salesmen/${id}`, salesmanData)
  return response.data
}

export const deleteSalesmanApi = async (id) => {
  const response = await axiosInstance.delete(`/salesmen/${id}`)
  return response.data
}