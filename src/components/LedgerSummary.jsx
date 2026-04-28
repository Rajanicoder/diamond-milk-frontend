function LedgerSummary({ summary, loading }) {
  const items = [
    {
      title: 'Total Outstanding',
      value: loading ? 'Loading...' : `₹${summary?.totalOutstanding || 0}`,
    },
    {
      title: 'Collected This Month',
      value: loading ? 'Loading...' : `₹${summary?.collectedThisMonth || 0}`,
    },
    {
      title: 'Pending Shops',
      value: loading ? 'Loading...' : `${summary?.pendingShops || 0}`,
    },
    {
      title: 'Total Ledger Entries',
      value: loading ? 'Loading...' : `${summary?.totalLedgerEntries || 0}`,
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((item, index) => (
        <div
          key={index}
          className="rounded-2xl border border-slate-700 bg-slate-800 p-5"
        >
          <p className="text-sm text-slate-400">{item.title}</p>
          <h3 className="mt-2 text-2xl font-bold text-white">{item.value}</h3>
        </div>
      ))}
    </div>
  )
}

export default LedgerSummary