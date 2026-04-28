import axiosInstance from '../api/axiosInstance'

export const getAllShopsApi = async () => {
  const response = await axiosInstance.get('/shops')
  return response.data
}

export const createShopApi = async (shopData) => {
  const response = await axiosInstance.post('/shops', shopData)
  return response.data
}

export const updateShopApi = async (id, shopData) => {
  const response = await axiosInstance.put(`/shops/${id}`, shopData)
  return response.data
}

export const deleteShopApi = async (id) => {
  const response = await axiosInstance.delete(`/shops/${id}`)
  return response.data
}