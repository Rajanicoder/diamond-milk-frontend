import { useEffect, useState } from 'react'
import { deleteDeliveryApi, getAllDeliveriesApi } from '../services/deliveryService'
import { getSettingsApi } from '../services/settingsService'

function DeliveryPageTable({ refreshTrigger, onEditDelivery }) {
  const [deliveries, setDeliveries] = useState([])
  const [settings, setSettings] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchDeliveries = async () => {
    try {
      setLoading(true)
      setError('')

      const [response, settingsRes] = await Promise.all([
        getAllDeliveriesApi(),
        getSettingsApi(),
      ])

      setDeliveries(response.data || [])
      setSettings(settingsRes.data || null)
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || 'Failed to fetch deliveries')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this delivery?')
    if (!confirmDelete) return

    try {
      await deleteDeliveryApi(id)
      fetchDeliveries()
    } catch (err) {
      alert(err?.response?.data?.message || err?.message || 'Failed to delete delivery')
    }
  }

  useEffect(() => {
    fetchDeliveries()
  }, [refreshTrigger])

  const currency = settings?.currency || 'INR'

  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-800 p-4 md:p-6">
      <div className="mb-5">
        <h3 className="text-xl font-bold text-white">Delivery Records</h3>
        <p className="mt-1 text-sm text-slate-400">
          View all daily milk delivery entries
        </p>
      </div>

      {loading && <p className="text-sm text-slate-400">Loading deliveries...</p>}
      {error && <p className="text-sm text-red-400">{error}</p>}

      {!loading && !error && (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left">
            <thead>
              <tr className="border-b border-slate-700 text-sm text-slate-400">
                <th className="py-3">Shop</th>
                <th className="py-3">Salesman</th>
                <th className="py-3">Quantity</th>
                <th className="py-3">Rate</th>
                <th className="py-3">Amount</th>
                <th className="py-3">Received</th>
                <th className="py-3">Payment</th>
                <th className="py-3">Date</th>
                <th className="py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {deliveries.length > 0 ? (
                deliveries.map((item) => {
                  const computedStatus =
                    Number(item.paymentReceived || 0) >= Number(item.totalAmount || 0)
                      ? 'Paid'
                      : 'Pending'

                  return (
                    <tr key={item._id} className="border-b border-slate-700 text-white">
                      <td className="py-4">{item.shop?.shopName || '-'}</td>
                      <td>{item.salesman?.name || '-'}</td>
                      <td>{item.quantity || 0} L</td>
                      <td>{currency} {item.ratePerLitre || 0}/L</td>
                      <td>{currency} {item.totalAmount || 0}</td>
                      <td>{currency} {item.paymentReceived || 0}</td>
                      <td>
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            computedStatus === 'Paid'
                              ? 'bg-green-500/20 text-green-400'
                              : 'bg-yellow-500/20 text-yellow-400'
                          }`}
                        >
                          {computedStatus}
                        </span>
                      </td>
                      <td>{new Date(item.deliveryDate).toLocaleDateString('en-GB')}</td>
                      <td>
                        <div className="flex gap-2">
                          <button
                            onClick={() => onEditDelivery(item)}
                            className="rounded-lg bg-cyan-500 px-3 py-1 text-sm font-medium text-slate-950"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(item._id)}
                            className="rounded-lg bg-red-500 px-3 py-1 text-sm font-medium text-white"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })
              ) : (
                <tr>
                  <td colSpan="9" className="py-6 text-center text-slate-400">
                    No deliveries found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default DeliveryPageTable