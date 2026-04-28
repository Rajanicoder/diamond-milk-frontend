import { useEffect, useMemo, useState } from 'react'
import CustomButton from './CustomButton'
import { createDeliveryApi, updateDeliveryApi } from '../services/deliveryService'
import { getAllShopsApi } from '../services/shopService'
import { getAllSalesmenApi } from '../services/salesmanService'
import { getSettingsApi } from '../services/settingsService'

function DeliveryPageForm({ onDeliverySaved, editDelivery, clearEditDelivery }) {
  const [shops, setShops] = useState([])
  const [salesmen, setSalesmen] = useState([])
  const [settings, setSettings] = useState(null)
  const [loadingOptions, setLoadingOptions] = useState(true)

  const [formData, setFormData] = useState({
    shop: '',
    salesman: '',
    quantity: '',
    ratePerLitre: '',
    paymentReceived: '',
    deliveryDate: new Date().toISOString().split('T')[0],
  })

  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        setLoadingOptions(true)
        setError('')

        const [shopsRes, salesmenRes, settingsRes] = await Promise.all([
          getAllShopsApi(),
          getAllSalesmenApi(),
          getSettingsApi(),
        ])

        setShops(shopsRes.data || [])
        setSalesmen(salesmenRes.data || [])
        setSettings(settingsRes.data || null)
      } catch (err) {
        setError(err?.response?.data?.message || 'Failed to load shops, salesmen or settings')
      } finally {
        setLoadingOptions(false)
      }
    }

    fetchOptions()
  }, [])

  useEffect(() => {
    if (editDelivery) {
      setFormData({
        shop: editDelivery.shop?._id || '',
        salesman: editDelivery.salesman?._id || '',
        quantity: editDelivery.quantity || '',
        ratePerLitre: editDelivery.ratePerLitre || '',
        paymentReceived: editDelivery.paymentReceived || '',
        deliveryDate: editDelivery.deliveryDate
          ? new Date(editDelivery.deliveryDate).toISOString().split('T')[0]
          : new Date().toISOString().split('T')[0],
      })
      setMessage('')
      setError('')
    } else {
      setFormData({
        shop: '',
        salesman: '',
        quantity: '',
        ratePerLitre: '',
        paymentReceived: '',
        deliveryDate: new Date().toISOString().split('T')[0],
      })
    }
  }, [editDelivery])

  const totalAmount = useMemo(() => {
    const qty = Number(formData.quantity || 0)
    const rate = Number(formData.ratePerLitre || 0)
    return qty * rate
  }, [formData.quantity, formData.ratePerLitre])

  const paymentStatus = useMemo(() => {
    const received = Number(formData.paymentReceived || 0)
    return totalAmount > 0 && received >= totalAmount ? 'Paid' : 'Pending'
  }, [formData.paymentReceived, totalAmount])

  const currency = settings?.currency || 'INR'

  const handleChange = (e) => {
    const { name, value } = e.target

    if (name === 'shop') {
      const selectedShop = shops.find((item) => item._id === value)

      setFormData((prev) => ({
        ...prev,
        shop: value,
        ratePerLitre: selectedShop?.ratePerLitre || '',
      }))
      return
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const resetForm = () => {
    setFormData({
      shop: '',
      salesman: '',
      quantity: '',
      ratePerLitre: '',
      paymentReceived: '',
      deliveryDate: new Date().toISOString().split('T')[0],
    })
    setMessage('')
    setError('')
    clearEditDelivery?.()
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    setError('')

    try {
      if (
        !formData.shop ||
        !formData.salesman ||
        !formData.quantity ||
        !formData.ratePerLitre ||
        !formData.deliveryDate
      ) {
        setError('Please fill all required fields')
        setLoading(false)
        return
      }

      const payload = {
        ...formData,
        quantity: Number(formData.quantity),
        ratePerLitre: Number(formData.ratePerLitre),
        paymentReceived: Number(formData.paymentReceived || 0),
        paymentStatus,
      }

      let response

      if (editDelivery?._id) {
        response = await updateDeliveryApi(editDelivery._id, payload)
        setMessage(response.message || 'Delivery updated successfully')
      } else {
        response = await createDeliveryApi(payload)
        setMessage(response.message || 'Delivery created successfully')
      }

      resetForm()
      onDeliverySaved?.()
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-800 p-5 md:p-6">
      <h3 className="text-xl font-bold text-white">
        {editDelivery ? 'Edit Delivery Entry' : 'Add Delivery Entry'}
      </h3>

      <p className="mt-1 text-sm text-slate-400">
        Enter daily milk supply details for each shop
      </p>

      <form onSubmit={handleSubmit} className="mt-5 grid gap-4">
        <select
          name="shop"
          value={formData.shop}
          onChange={handleChange}
          className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none"
          disabled={loadingOptions}
        >
          <option value="">Select shop</option>
          {shops.map((shop) => (
            <option key={shop._id} value={shop._id}>
              {shop.shopName}
            </option>
          ))}
        </select>

        <select
          name="salesman"
          value={formData.salesman}
          onChange={handleChange}
          className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none"
          disabled={loadingOptions}
        >
          <option value="">Select salesman</option>
          {salesmen.map((salesman) => (
            <option key={salesman._id} value={salesman._id}>
              {salesman.name}
            </option>
          ))}
        </select>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input
            type="number"
            name="quantity"
            placeholder="Milk quantity"
            value={formData.quantity}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none"
          />

          <input
            type="number"
            name="ratePerLitre"
            placeholder={`Rate per litre (${currency})`}
            value={formData.ratePerLitre}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input
            type="text"
            value={`${currency} ${totalAmount}`}
            readOnly
            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none"
            placeholder="Total amount"
          />

          <input
            type="text"
            value={paymentStatus}
            readOnly
            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none"
            placeholder="Payment status"
          />
        </div>

        <input
          type="number"
          name="paymentReceived"
          placeholder="Payment received"
          value={formData.paymentReceived}
          onChange={handleChange}
          className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none"
        />

        <input
          type="date"
          name="deliveryDate"
          value={formData.deliveryDate}
          onChange={handleChange}
          className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none"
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
                ? editDelivery
                  ? 'Updating...'
                  : 'Saving...'
                : editDelivery
                ? 'Update Delivery'
                : 'Save Delivery'
            }
            type="submit"
            className="w-full"
          />

          {editDelivery && (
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

export default DeliveryPageForm