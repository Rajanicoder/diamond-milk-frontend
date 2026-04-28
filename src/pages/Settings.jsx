import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'
import SettingsForm from '../components/SettingsForm'

function Settings() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: 'var(--background-color)', color: 'var(--text-color)' }}
    >
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <main className="min-h-screen p-4 sm:p-6 lg:ml-72 lg:p-8">
        <Topbar
          title="Settings"
          subtitle="Customize your software settings"
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        <SettingsForm />
      </main>
    </div>
  )
}

export default Settings