import { useEffect, useState } from 'react'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'
import ReportCards from '../components/ReportCards'
import {
  getReportsSummaryApi,
  getShopWiseReportApi,
} from '../services/reportService'
import { getSettingsApi } from '../services/settingsService'

function Reports() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [summary, setSummary] = useState(null)
  const [reportRows, setReportRows] = useState([])
  const [settings, setSettings] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const currentDate = new Date()
  const [selectedMonth, setSelectedMonth] = useState(currentDate.getMonth() + 1)
  const [selectedYear, setSelectedYear] = useState(currentDate.getFullYear())

  const fetchReports = async () => {
    try {
      setLoading(true)
      setError('')

      const [summaryRes, shopWiseRes, settingsRes] = await Promise.all([
        getReportsSummaryApi(selectedMonth, selectedYear),
        getShopWiseReportApi(selectedMonth, selectedYear),
        getSettingsApi(),
      ])

      setSummary(summaryRes.data || null)
      setReportRows(shopWiseRes.data || [])
      setSettings(settingsRes.data || null)
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || 'Failed to fetch reports')
      setSummary(null)
      setReportRows([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchReports()
  }, [selectedMonth, selectedYear])

  const currency = settings?.currency || 'INR'

  return (
    <div className="min-h-screen"
  style={{ backgroundColor: 'var(--background-color)', color: 'var(--text-color)' }}>
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <main className="min-h-screen p-4 sm:p-6 lg:ml-72 lg:p-8">
        <Topbar
          title="Reports Overview"
          subtitle="Track performance and payments"
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        <div className="mb-6 rounded-2xl border border-slate-700 bg-slate-800 p-5 md:p-6">
          <h2 className="text-2xl font-bold text-white">
            {settings?.agencyName || 'Diamond Milk Agency'}
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            {settings?.address || 'Agency address not added'}
          </p>
          <div className="mt-2 flex flex-col gap-1 text-sm text-slate-400 md:flex-row md:gap-6">
            <span>Phone: {settings?.phone || '-'}</span>
            <span>Email: {settings?.email || '-'}</span>
            <span>Currency: {currency}</span>
          </div>
        </div>

        <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-slate-700 bg-slate-800 p-4 md:flex-row md:items-end">
          <div className="w-full">
            <label className="mb-2 block text-sm text-slate-400">Select Month</label>
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none"
            >
              <option value={1}>January</option>
              <option value={2}>February</option>
              <option value={3}>March</option>
              <option value={4}>April</option>
              <option value={5}>May</option>
              <option value={6}>June</option>
              <option value={7}>July</option>
              <option value={8}>August</option>
              <option value={9}>September</option>
              <option value={10}>October</option>
              <option value={11}>November</option>
              <option value={12}>December</option>
            </select>
          </div>

          <div className="w-full">
            <label className="mb-2 block text-sm text-slate-400">Select Year</label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none"
            >
              <option value={2024}>2024</option>
              <option value={2025}>2025</option>
              <option value={2026}>2026</option>
              <option value={2027}>2027</option>
              <option value={2028}>2028</option>
            </select>
          </div>

          <div className="w-full md:w-auto">
            <button
              onClick={fetchReports}
              className="w-full rounded-xl bg-cyan-500 px-4 py-3 font-semibold text-slate-950 md:w-auto"
            >
              Apply Filter
            </button>
          </div>
        </div>

        <ReportCards
          summary={summary}
          loading={loading}
          currency={currency}
        />

        <div className="mt-6 rounded-2xl border border-slate-700 bg-slate-800 p-4 md:p-6">
          <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-xl font-bold text-white">Monthly Shop Report</h3>
              <p className="mt-1 text-sm text-slate-400">
                Summary of milk supplied, paid and pending amount
              </p>
            </div>

            <button
              onClick={() => window.print()}
              className="rounded-xl bg-cyan-500 px-4 py-2 font-semibold text-slate-950"
            >
              Export
            </button>
          </div>

          {error && (
            <p className="mb-4 rounded-lg bg-red-500/15 px-3 py-2 text-sm text-red-400">
              {error}
            </p>
          )}

          {loading ? (
            <p className="text-sm text-slate-400">Loading reports...</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left">
                <thead>
                  <tr className="border-b border-slate-700 text-sm text-slate-400">
                    <th className="py-3">Shop</th>
                    <th className="py-3">Supplied</th>
                    <th className="py-3">Amount</th>
                    <th className="py-3">Paid</th>
                    <th className="py-3">Pending</th>
                  </tr>
                </thead>
                <tbody>
                  {reportRows.length > 0 ? (
                    reportRows.map((row) => (
                      <tr key={row.shopId} className="border-b border-slate-700 text-white">
                        <td className="py-4">{row.shop}</td>
                        <td>{row.supplied || 0} L</td>
                        <td>{currency} {row.amount || 0}</td>
                        <td>{currency} {row.paid || 0}</td>
                        <td>{currency} {row.pending || 0}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="py-6 text-center text-slate-400">
                        No report data found for selected month
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default Reports