function ReportCards({ summary, loading, currency = 'INR' }) {
  const reports = [
    {
      title: 'Total Revenue',
      value: loading ? 'Loading...' : `${currency} ${summary?.totalRevenue || 0}`,
      subText: 'Current month collection',
    },
    {
      title: 'Total Milk Delivered',
      value: loading ? 'Loading...' : `${summary?.totalMilkDelivered || 0} L`,
      subText: 'This month total supply',
    },
    {
      title: 'Pending Payments',
      value: loading ? 'Loading...' : `${currency} ${summary?.pendingPayments || 0}`,
      subText: 'Outstanding from shops',
    },
    {
      title: 'Active Shops',
      value: loading ? 'Loading...' : `${summary?.activeShops || 0}`,
      subText: 'Currently receiving delivery',
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {reports.map((item, index) => (
        <div
          key={index}
          className="rounded-2xl border p-5"
          style={{
            backgroundColor: 'var(--card-color)',
            borderColor: 'var(--border-color)',
          }}
        >
          <p className="text-sm" style={{ color: 'var(--muted-text)' }}>
            {item.title}
          </p>
          <h3
            className="mt-2 text-2xl font-bold"
            style={{ color: 'var(--text-color)' }}
          >
            {item.value}
          </h3>
          <p className="mt-2 text-sm" style={{ color: 'var(--muted-text-2)' }}>
            {item.subText}
          </p>
        </div>
      ))}
    </div>
  )
}

export default ReportCards