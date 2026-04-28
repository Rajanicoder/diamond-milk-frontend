import { useEffect, useState } from 'react'
import CustomInput from './CustomInput'
import CustomButton from './CustomButton'
import { createShopApi, updateShopApi } from '../services/shopService'

function ShopForm({ onShopCreated, editShop, clearEditShop }) {
  const [formData, setFormData] = useState({
    shopName: '',
    ownerName: '',
    phone: '',
    ratePerLitre: '',
    address: '',
  })

  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (editShop) {
      setFormData({
        shopName: editShop.shopName || '',
        ownerName: editShop.ownerName || '',
        phone: editShop.phone || '',
        ratePerLitre: editShop.ratePerLitre || '',
        address: editShop.address || '',
      })
      setMessage('')
      setError('')
    } else {
      setFormData({
        shopName: '',
        ownerName: '',
        phone: '',
        ratePerLitre: '',
        address: '',
      })
    }
  }, [editShop])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const resetForm = () => {
    setFormData({
      shopName: '',
      ownerName: '',
      phone: '',
      ratePerLitre: '',
      address: '',
    })
    setMessage('')
    setError('')
    if (clearEditShop) {
      clearEditShop()
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    setError('')

    try {
      if (
        !formData.shopName ||
        !formData.ownerName ||
        !formData.phone ||
        !formData.ratePerLitre
      ) {
        setError('Please fill all required fields')
        setLoading(false)
        return
      }

      const payload = {
        ...formData,
        ratePerLitre: Number(formData.ratePerLitre),
      }

      let response

      if (editShop?._id) {
        response = await updateShopApi(editShop._id, payload)
        setMessage(response.message || 'Shop updated successfully')
      } else {
        response = await createShopApi(payload)
        setMessage(response.message || 'Shop created successfully')
      }

      setFormData({
        shopName: '',
        ownerName: '',
        phone: '',
        ratePerLitre: '',
        address: '',
      })

      if (clearEditShop) {
        clearEditShop()
      }

      if (onShopCreated) {
        onShopCreated()
      }
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-800 p-5 md:p-6">
      <h3 className="text-xl font-bold text-white">
        {editShop ? 'Edit Shop' : 'Add New Shop'}
      </h3>

      <p className="mt-1 text-sm text-slate-400">
        {editShop
          ? 'Update shop details for milk delivery and account management'
          : 'Add shop details for milk delivery and account management'}
      </p>

      <form onSubmit={handleSubmit} className="mt-5 grid gap-4">
        <CustomInput
          name="shopName"
          placeholder="Shop name"
          value={formData.shopName}
          onChange={handleChange}
        />

        <CustomInput
          name="ownerName"
          placeholder="Owner name"
          value={formData.ownerName}
          onChange={handleChange}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <CustomInput
            name="phone"
            placeholder="Phone number"
            value={formData.phone}
            onChange={handleChange}
          />

          <CustomInput
            name="ratePerLitre"
            placeholder="Rate per litre"
            value={formData.ratePerLitre}
            onChange={handleChange}
            type="number"
          />
        </div>

        <textarea
          name="address"
          rows="4"
          placeholder="Shop address"
          value={formData.address}
          onChange={handleChange}
          className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none"
        />

        {message && (
          <p className="rounded-lg bg-green-500/15 px-3 py-2 text-sm text-green-400">
            {message}
          </p>
        )}

        {error && (
          <p className="rounded-lg bg-red-500/15 px-3 py-2 text-sm text-red-400">
            {error}
          </p>
        )}

        <div className="flex gap-3">
          <CustomButton
            text={
              loading
                ? editShop
                  ? 'Updating...'
                  : 'Saving...'
                : editShop
                ? 'Update Shop'
                : 'Save Shop'
            }
            type="submit"
            className="w-full"
          />

          {editShop && (
            <button
              type="button"
              onClick={resetForm}
              className="w-full rounded-xl border border-slate-600 bg-slate-700 px-4 py-3 font-semibold text-white"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  )
}

export default ShopForm