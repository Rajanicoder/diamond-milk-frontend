function InvoiceSummary({ summary, loading }) {
  const summaryData = [
    {
      title: 'Total Invoices',
      value: loading ? 'Loading...' : `${summary?.totalInvoices || 0}`,
      subText: 'Generated for selected month',
    },
    {
      title: 'Paid Invoices',
      value: loading ? 'Loading...' : `${summary?.paidInvoices || 0}`,
      subText: 'Successfully collected',
    },
    {
      title: 'Pending Invoices',
      value: loading ? 'Loading...' : `${summary?.pendingInvoices || 0}`,
      subText: 'Awaiting payment',
    },
    {
      title: 'Invoice Amount',
      value: loading ? 'Loading...' : `₹${summary?.invoiceAmount || 0}`,
      subText: 'Selected month billing total',
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {summaryData.map((item, index) => (
        <div
          key={index}
          className="rounded-2xl border border-slate-700 bg-slate-800 p-5"
        >
          <p className="text-sm text-slate-400">{item.title}</p>
          <h3 className="mt-2 text-2xl font-bold text-white">{item.value}</h3>
          <p className="mt-2 text-sm text-slate-500">{item.subText}</p>
        </div>
      ))}
    </div>
  )
}

export default InvoiceSummary