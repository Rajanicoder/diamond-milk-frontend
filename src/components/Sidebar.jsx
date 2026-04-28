import { useEffect, useState } from 'react'
import {
  LayoutDashboard,
  Truck,
  Store,
  Users,
  FileText,
  Settings as SettingsIcon,
  Receipt,
  LogOut,
  X,
} from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { getSettingsApi } from '../services/settingsService'
import { useAuth } from '../context/AuthContext'

function Sidebar({ isOpen, onClose }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { logout } = useAuth()
  const [settings, setSettings] = useState(null)

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={18} /> },
    { name: 'Deliveries', path: '/deliveries', icon: <Truck size={18} /> },
    { name: 'Shops', path: '/shops', icon: <Store size={18} /> },
    { name: 'Salesmen', path: '/salesmen', icon: <Users size={18} /> },
    { name: 'Reports', path: '/reports', icon: <FileText size={18} /> },
    { name: 'Ledger', path: '/ledger', icon: <FileText size={18} /> },
    { name: 'Invoices', path: '/invoices', icon: <Receipt size={18} /> },
    { name: 'Settings', path: '/settings', icon: <SettingsIcon size={18} /> },
  ]

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await getSettingsApi()
        const data = response?.data || response || {}
        setSettings(data)
      } catch (error) {
        console.error('Failed to fetch settings:', error)
      }
    }

    fetchSettings()
  }, [])

  const handleLogout = () => {
    logout()
    onClose?.()
    navigate('/')
  }

  const agencyName = settings?.agencyName || 'Diamond Milk Agency'

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed left-0 top-0 z-50 h-screen w-72 border-r
          transform transition-transform duration-300
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0
        `}
        style={{
          backgroundColor: 'var(--card-color)',
          borderColor: 'var(--border-color)',
        }}
      >
        <div className="flex h-full flex-col overflow-hidden">
          <div
            className="flex items-center justify-between border-b p-5"
            style={{ borderColor: 'var(--border-color)' }}
          >
            <div className="min-w-0">
              <h1
                className="truncate text-2xl font-bold"
                style={{ color: 'var(--text-color)' }}
              >
                {agencyName}
              </h1>
              <p className="mt-1 text-sm" style={{ color: 'var(--muted-text)' }}>
                Agency Software
              </p>
            </div>

            <button
              onClick={onClose}
              className="rounded-xl border p-2 lg:hidden"
              style={{
                borderColor: 'var(--border-color)',
                backgroundColor: 'var(--background-color)',
                color: 'var(--text-color)',
              }}
            >
              <X size={18} />
            </button>
          </div>

          <nav className="hide-scrollbar flex-1 space-y-3 overflow-y-auto px-4 py-5">
            {menuItems.map((item, index) => {
              const isActive = location.pathname === item.path

              return (
                <Link
                  key={index}
                  to={item.path}
                  onClick={onClose}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition"
                  style={{
                    backgroundColor: isActive ? 'var(--primary-color)' : 'var(--background-color)',
                    color: isActive ? 'var(--background-color)' : 'var(--text-color)',
                  }}
                >
                  {item.icon}
                  {item.name}
                </Link>
              )
            })}
          </nav>

          <div
            className="border-t p-4"
            style={{ borderColor: 'var(--border-color)' }}
          >
            <button
              onClick={handleLogout}
              className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90"
              style={{ backgroundColor: 'var(--danger-color)' }}
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar