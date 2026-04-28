function formatDate(date) {
  if (!date) return '-'
  return new Date(date).toLocaleDateString('en-GB')
}

function InvoiceTemplate({ invoice, settings }) {
  if (!invoice) return null

  const companyInfo = {
    name: settings?.agencyName || 'Diamond Milk Agency',
    address: settings?.address || '-',
    phone: settings?.phone || '-',
    email: settings?.email || '-',
    gst: settings?.gstNumber || '-',
    currency: settings?.currency || 'INR',
  }

  return (
    <div className="mx-auto w-full max-w-4xl bg-white p-8 text-slate-900">
      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <h1 className="text-3xl font-bold">{companyInfo.name}</h1>
            <p className="mt-4 text-base text-slate-700">{companyInfo.address}</p>
            <p className="text-base text-slate-700">Phone: {companyInfo.phone}</p>
            <p className="text-base text-slate-700">Email: {companyInfo.email}</p>
            <p className="text-base text-slate-700">GST: {companyInfo.gst}</p>
          </div>

          <div className="text-left md:text-right">
            <h2 className="text-2xl font-bold">TAX INVOICE</h2>
            <p className="mt-4 text-base text-slate-700">
              <span className="font-semibold">Invoice No:</span> {invoice.invoiceNo}
            </p>
            <p className="text-base text-slate-700">
              <span className="font-semibold">Invoice Date:</span> {formatDate(invoice.date)}
            </p>
            <p className="text-base text-slate-700">
              <span className="font-semibold">Status:</span> {invoice.status}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div>
            <h3 className="text-lg font-semibold uppercase tracking-wide text-slate-500">
              Bill To
            </h3>
            <p className="mt-3 text-2xl font-bold">{invoice.shop}</p>
            <p className="mt-1 text-base text-slate-700">Milk supply customer</p>
          </div>

          <div>
            <h3 className="text-lg font-semibold uppercase tracking-wide text-slate-500">
              Invoice Period
            </h3>
            <p className="mt-3 text-base text-slate-700">
              Monthly billing for selected period
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-100">
                <th className="border-b border-slate-200 px-5 py-4 text-left text-lg font-semibold">
                  Description
                </th>
                <th className="border-b border-slate-200 px-5 py-4 text-left text-lg font-semibold">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border-b border-slate-200 px-5 py-4 text-base">
                  Milk supply billing for {invoice.shop}
                </td>
                <td className="border-b border-slate-200 px-5 py-4 text-base">
                  {companyInfo.currency} {invoice.amount || 0}
                </td>
              </tr>
              <tr>
                <td className="border-b border-slate-200 px-5 py-4 text-base">
                  Amount received
                </td>
                <td className="border-b border-slate-200 px-5 py-4 text-base">
                  {companyInfo.currency} {invoice.paidAmount || 0}
                </td>
              </tr>
              <tr>
                <td className="px-5 py-4 text-base font-semibold">Balance due</td>
                <td className="px-5 py-4 text-base font-semibold">
                  {companyInfo.currency} {invoice.dueAmount || 0}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="ml-auto w-full max-w-sm space-y-3 rounded-2xl border border-slate-200 p-5">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <span className="text-base">Total Amount</span>
            <span className="text-base font-semibold">
              {companyInfo.currency} {invoice.amount || 0}
            </span>
          </div>
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <span className="text-base">Paid Amount</span>
            <span className="text-base font-semibold">
              {companyInfo.currency} {invoice.paidAmount || 0}
            </span>
          </div>
          <div className="flex items-center justify-between text-xl font-bold">
            <span>Due Amount</span>
            <span>
              {companyInfo.currency} {invoice.dueAmount || 0}
            </span>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-6">
          <p className="text-sm text-slate-600">Thank you for your business.</p>
          <p className="mt-2 text-xs text-slate-500">
            This is a system-generated invoice.
          </p>
        </div>
      </div>
    </div>
  )
}

export default InvoiceTemplate