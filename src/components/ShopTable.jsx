import { useEffect, useState } from 'react'
import { deleteShopApi, getAllShopsApi } from '../services/shopService'

function ShopTable({ refreshTrigger, onEditShop }) {
  const [shops, setShops] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchShops = async () => {
    try {
      setLoading(true)
      setError('')
      const response = await getAllShopsApi()
      setShops(response.data || [])
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to fetch shops')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this shop?')

    if (!confirmDelete) return

    try {
      await deleteShopApi(id)
      fetchShops()
    } catch (err) {
      alert(err?.response?.data?.message || 'Failed to delete shop')
    }
  }

  useEffect(() => {
    fetchShops()
  }, [refreshTrigger])

  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-800 p-4 md:p-6">
      <div className="mb-5">
        <h3 className="text-xl font-bold text-white">Shop List</h3>
        <p className="mt-1 text-sm text-slate-400">
          View all registered shops and their milk rate details
        </p>
      </div>

      {loading && <p className="text-sm text-slate-400">Loading shops...</p>}
      {error && <p className="text-sm text-red-400">{error}</p>}

      {!loading && !error && (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead>
              <tr className="border-b border-slate-700 text-sm text-slate-400">
                <th className="py-3">Shop Name</th>
                <th className="py-3">Owner</th>
                <th className="py-3">Phone</th>
                <th className="py-3">Rate</th>
                <th className="py-3">Address</th>
                <th className="py-3">Status</th>
                <th className="py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {shops.length > 0 ? (
                shops.map((shop) => (
                  <tr key={shop._id} className="border-b border-slate-700 text-white">
                    <td className="py-4">{shop.shopName}</td>
                    <td>{shop.ownerName}</td>
                    <td>{shop.phone}</td>
                    <td>₹{shop.ratePerLitre}/L</td>
                    <td>{shop.address || '-'}</td>
                    <td>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          shop.isActive
                            ? 'bg-green-500/20 text-green-400'
                            : 'bg-red-500/20 text-red-400'
                        }`}
                      >
                        {shop.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td>
                      <div className="flex gap-2">
                        <button
                          onClick={() => onEditShop(shop)}
                          className="rounded-lg bg-cyan-500 px-3 py-1 text-sm font-medium text-slate-950"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(shop._id)}
                          className="rounded-lg bg-red-500 px-3 py-1 text-sm font-medium text-white"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="py-6 text-center text-slate-400">
                    No shops found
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

export default ShopTable