import { useEffect, useState } from 'react'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'
import LedgerSummary from '../components/LedgerSummary'
import LedgerTable from '../components/LedgerTable'
import {
  getLedgerSummaryApi,
  getLedgerTableApi,
} from '../services/ledgerService'

function Ledger() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [summary, setSummary] = useState(null)
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const currentDate = new Date()
  const [selectedMonth, setSelectedMonth] = useState(currentDate.getMonth() + 1)
  const [selectedYear, setSelectedYear] = useState(currentDate.getFullYear())

  const fetchLedger = async () => {
    try {
      setLoading(true)
      setError('')

      const [summaryRes, tableRes] = await Promise.all([
        getLedgerSummaryApi(selectedMonth, selectedYear),
        getLedgerTableApi(selectedMonth, selectedYear),
      ])

      setSummary(summaryRes.data || null)
      setRows(tableRes.data || [])
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || 'Failed to fetch ledger')
      setSummary(null)
      setRows([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchLedger()
  }, [selectedMonth, selectedYear])

  return (
    <div className="min-h-screen"
  style={{ backgroundColor: 'var(--background-color)', color: 'var(--text-color)' }}>
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <main className="min-h-screen p-4 sm:p-6 lg:ml-72 lg:p-8">
        <Topbar
          title="Ledger / Khata"
          subtitle="Track payment dues and collections"
          onMenuClick={() => setIsSidebarOpen(true)}
        />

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
              onClick={fetchLedger}
              className="w-full rounded-xl bg-cyan-500 px-4 py-3 font-semibold text-slate-950 md:w-auto"
            >
              Apply Filter
            </button>
          </div>
        </div>

        <LedgerSummary summary={summary} loading={loading} />

        <div className="mt-6">
          <LedgerTable rows={rows} loading={loading} error={error} />
        </div>
      </main>
    </div>
  )
}

export default Ledger