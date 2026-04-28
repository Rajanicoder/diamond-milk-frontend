import { useEffect, useState } from 'react'
import {
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'
import StatsCard from '../components/StatsCard'
import {
  getDashboardSummaryApi,
  getDashboardChartApi,
} from '../services/dashboardService'
import { getSettingsApi } from '../services/settingsService'

function Dashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [summary, setSummary] = useState(null)
  const [chartData, setChartData] = useState([])
  const [settings, setSettings] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchDashboard = async () => {
    try {
      setLoading(true)
      setError('')

      const [summaryRes, chartRes, settingsRes] = await Promise.all([
        getDashboardSummaryApi(),
        getDashboardChartApi(),
        getSettingsApi(),
      ])

      setSummary(summaryRes.data || null)
      setChartData(chartRes.data || [])
      setSettings(settingsRes.data || null)
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || 'Failed to fetch dashboard')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDashboard()
  }, [])

  const currency = settings?.currency || 'INR'
  const agencyName = settings?.agencyName || 'Diamond Milk Agency'

  const statsData = [
    {
      title: 'Today Delivery',
      value: loading ? 'Loading...' : `${summary?.todayDeliveryLitres || 0} L`,
      subText: 'Today total milk supplied',
    },
    {
      title: 'Today Revenue',
      value: loading ? 'Loading...' : `${currency} ${summary?.todayRevenue || 0}`,
      subText: 'Today total collection',
    },
    {
      title: 'Pending Amount',
      value: loading ? 'Loading...' : `${currency} ${summary?.pendingAmount || 0}`,
      subText: 'Overall unpaid amount',
    },
    {
      title: 'Active Salesmen',
      value: loading ? 'Loading...' : `${summary?.activeSalesmen || 0}`,
      subText: 'Currently active delivery staff',
    },
  ]

  const formattedChartData = chartData.map((item) => ({
    ...item,
    day: new Date(item.date).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
    }),
  }))

  return (
    <div className="min-h-screen"
  style={{ backgroundColor: 'var(--background-color)', color: 'var(--text-color)' }}>
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <main className="min-h-screen p-4 sm:p-6 lg:ml-72 lg:p-8">
        <Topbar
          title="Delivery & Accounting Dashboard"
          subtitle={agencyName}
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        {error && (
          <div className="mb-4 rounded-xl bg-red-500/15 px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statsData.map((item, index) => (
            <StatsCard
              key={index}
              title={item.title}
              value={item.value}
              subText={item.subText}
            />
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-slate-700 bg-slate-800 p-4 md:p-6">
          <div className="mb-5">
            <h3 className="text-xl font-bold text-white">Last 7 Days Overview</h3>
            <p className="mt-1 text-sm text-slate-400">
              Dynamic delivery and revenue chart
            </p>
          </div>

          {loading ? (
            <p className="text-sm text-slate-400">Loading chart...</p>
          ) : (
            <div className="h-[360px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={formattedChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="day" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      border: '1px solid #334155',
                      borderRadius: '12px',
                      color: '#fff',
                    }}
                  />
                  <Legend />
                  <Bar
                    dataKey="litres"
                    name="Milk (L)"
                    fill="#22d3ee"
                    radius={[6, 6, 0, 0]}
                  />
                  <Bar
                    dataKey="revenue"
                    name={`Revenue (${currency})`}
                    fill="#38bdf8"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default Dashboard