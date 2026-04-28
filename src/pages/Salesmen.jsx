import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'
import SalesmanForm from '../components/SalesmanForm'
import SalesmanTable from '../components/SalesmanTable'

function Salesmen() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [refreshTrigger, setRefreshTrigger] = useState(0)
  const [editSalesman, setEditSalesman] = useState(null)

  const handleSalesmanSaved = () => {
    setRefreshTrigger((prev) => prev + 1)
  }

  const handleEditSalesman = (salesman) => {
    setEditSalesman(salesman)
  }

  const clearEditSalesman = () => {
    setEditSalesman(null)
  }

  return (
    <div className="min-h-screen"
  style={{ backgroundColor: 'var(--background-color)', color: 'var(--text-color)' }}>
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <main className="min-h-screen p-4 sm:p-6 lg:ml-72 lg:p-8">
        <Topbar
          title="Salesmen Management"
          subtitle="Manage delivery staff details"
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <div>
            <SalesmanForm
              onSalesmanSaved={handleSalesmanSaved}
              editSalesman={editSalesman}
              clearEditSalesman={clearEditSalesman}
            />
          </div>

          <div className="xl:col-span-2">
            <SalesmanTable
              refreshTrigger={refreshTrigger}
              onEditSalesman={handleEditSalesman}
            />
          </div>
        </div>
      </main>
    </div>
  )
}

export default Salesmen