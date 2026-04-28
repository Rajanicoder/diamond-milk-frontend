function LedgerTable({ rows, loading, error }) {
  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-800 p-4 md:p-6">
      <div className="mb-5">
        <h3 className="text-xl font-bold text-white">Shop Ledger</h3>
        <p className="mt-1 text-sm text-slate-400">
          Payment and outstanding summary for all shops
        </p>
      </div>

      {error && (
        <p className="mb-4 rounded-lg bg-red-500/15 px-3 py-2 text-sm text-red-400">
          {error}
        </p>
      )}

      {loading ? (
        <p className="text-sm text-slate-400">Loading ledger...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead>
              <tr className="border-b border-slate-700 text-sm text-slate-400">
                <th className="py-3">Shop</th>
                <th className="py-3">Total</th>
                <th className="py-3">Paid</th>
                <th className="py-3">Due</th>
                <th className="py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.length > 0 ? (
                rows.map((item) => (
                  <tr key={item.shopId} className="border-b border-slate-700 text-white">
                    <td className="py-4">{item.shop}</td>
                    <td>₹{item.total || 0}</td>
                    <td>₹{item.paid || 0}</td>
                    <td>₹{item.due || 0}</td>
                    <td>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          item.status === 'Paid'
                            ? 'bg-green-500/20 text-green-400'
                            : 'bg-yellow-500/20 text-yellow-400'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="py-6 text-center text-slate-400">
                    No ledger data found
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

export default LedgerTable