import { useEffect, useState } from 'react'
import { deleteSalesmanApi, getAllSalesmenApi } from '../services/salesmanService'

function SalesmanTable({ refreshTrigger, onEditSalesman }) {
  const [salesmen, setSalesmen] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchSalesmen = async () => {
    try {
      setLoading(true)
      setError('')
      const response = await getAllSalesmenApi()
      setSalesmen(response.data || [])
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || 'Failed to fetch salesmen')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this salesman?')
    if (!confirmDelete) return

    try {
      await deleteSalesmanApi(id)
      fetchSalesmen()
    } catch (err) {
      alert(err?.response?.data?.message || err?.message || 'Failed to delete salesman')
    }
  }

  useEffect(() => {
    fetchSalesmen()
  }, [refreshTrigger])

  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-800 p-4 md:p-6">
      <div className="mb-5">
        <h3 className="text-xl font-bold text-white">Salesman List</h3>
        <p className="mt-1 text-sm text-slate-400">
          Manage delivery staff and route assignments
        </p>
      </div>

      {loading && <p className="text-sm text-slate-400">Loading salesmen...</p>}
      {error && <p className="text-sm text-red-400">{error}</p>}

      {!loading && !error && (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead>
              <tr className="border-b border-slate-700 text-sm text-slate-400">
                <th className="py-3">Name</th>
                <th className="py-3">Phone</th>
                <th className="py-3">Route</th>
                <th className="py-3">Vehicle</th>
                <th className="py-3">Status</th>
                <th className="py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {salesmen.length > 0 ? (
                salesmen.map((item) => (
                  <tr key={item._id} className="border-b border-slate-700 text-white">
                    <td className="py-4">{item.name}</td>
                    <td>{item.phone}</td>
                    <td>{item.routeName}</td>
                    <td>{item.vehicleNumber}</td>
                    <td>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          item.isActive
                            ? 'bg-green-500/20 text-green-400'
                            : 'bg-red-500/20 text-red-400'
                        }`}
                      >
                        {item.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td>
                      <div className="flex gap-2">
                        <button
                          onClick={() => onEditSalesman(item)}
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
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="py-6 text-center text-slate-400">
                    No salesmen found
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

export default SalesmanTable