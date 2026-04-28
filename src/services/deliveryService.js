import axiosInstance from '../api/axiosInstance'

export const getAllDeliveriesApi = async () => {
  const response = await axiosInstance.get('/deliveries')
  return response.data
}

export const createDeliveryApi = async (deliveryData) => {
  const response = await axiosInstance.post('/deliveries', deliveryData)
  return response.data
}

export const updateDeliveryApi = async (id, deliveryData) => {
  const response = await axiosInstance.put(`/deliveries/${id}`, deliveryData)
  return response.data
}

export const deleteDeliveryApi = async (id) => {
  const response = await axiosInstance.delete(`/deliveries/${id}`)
  return response.data
}