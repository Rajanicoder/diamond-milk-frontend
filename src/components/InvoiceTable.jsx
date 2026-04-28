function InvoiceTable({
  rows = [],
  loading = false,
  error = '',
  onViewInvoice,
  onDownloadInvoice,
}) {
  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-800 p-4 md:p-6">
      <div className="mb-5">
        <h3 className="text-xl font-bold text-white">Invoice List</h3>
        <p className="mt-1 text-sm text-slate-400">
          All generated invoices with payment status
        </p>
      </div>

      {error && (
        <p className="mb-4 rounded-lg bg-red-500/15 px-3 py-2 text-sm text-red-400">
          {error}
        </p>
      )}

      {loading ? (
        <p className="text-sm text-slate-400">Loading invoices...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left">
            <thead>
              <tr className="border-b border-slate-700 text-sm text-slate-400">
                <th className="py-3 pr-4 whitespace-nowrap">Invoice No</th>
                <th className="py-3 pr-4 whitespace-nowrap">Shop Name</th>
                <th className="py-3 pr-4 whitespace-nowrap">Date</th>
                <th className="py-3 pr-4 whitespace-nowrap">Amount</th>
                <th className="py-3 pr-4 whitespace-nowrap">Paid</th>
                <th className="py-3 pr-4 whitespace-nowrap">Due</th>
                <th className="py-3 pr-4 whitespace-nowrap">Status</th>
                <th className="py-3 pr-4 whitespace-nowrap min-w-[220px]">Action</th>
              </tr>
            </thead>

            <tbody>
              {rows.length > 0 ? (
                rows.map((item) => (
                  <tr key={item.invoiceId} className="border-b border-slate-700 text-white">
                    <td className="py-4 pr-4 whitespace-nowrap">{item.invoiceNo}</td>
                    <td className="pr-4 whitespace-nowrap">{item.shop}</td>
                    <td className="pr-4 whitespace-nowrap">
                      {new Date(item.date).toLocaleDateString('en-GB')}
                    </td>
                    <td className="pr-4 whitespace-nowrap">₹{item.amount || 0}</td>
                    <td className="pr-4 whitespace-nowrap">₹{item.paidAmount || 0}</td>
                    <td className="pr-4 whitespace-nowrap">₹{item.dueAmount || 0}</td>
                    <td className="pr-4 whitespace-nowrap">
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
                    <td className="pr-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onViewInvoice?.(item)}
                          className="rounded-lg bg-cyan-500 px-3 py-1 text-sm font-medium text-slate-950"
                        >
                          View
                        </button>

                        <button
                          type="button"
                          onClick={() => onDownloadInvoice?.(item)}
                          className="rounded-lg bg-slate-700 px-3 py-1 text-sm font-medium text-white"
                        >
                          Download
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="py-6 text-center text-slate-400">
                    No invoices found for selected month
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

export default InvoiceTable