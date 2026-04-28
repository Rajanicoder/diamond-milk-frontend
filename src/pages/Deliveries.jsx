import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'
import DeliveryPageForm from '../components/DeliveryPageForm'
import DeliveryPageTable from '../components/DeliveryPageTable'

function Deliveries() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [refreshTrigger, setRefreshTrigger] = useState(0)
  const [editDelivery, setEditDelivery] = useState(null)

  const handleDeliverySaved = () => {
    setRefreshTrigger((prev) => prev + 1)
  }

  const handleEditDelivery = (delivery) => {
    setEditDelivery(delivery)
  }

  const clearEditDelivery = () => {
    setEditDelivery(null)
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
          title="Deliveries Management"
          subtitle="Manage daily milk supply entries"
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <div>
            <DeliveryPageForm
              onDeliverySaved={handleDeliverySaved}
              editDelivery={editDelivery}
              clearEditDelivery={clearEditDelivery}
            />
          </div>

          <div className="xl:col-span-2">
            <DeliveryPageTable
              refreshTrigger={refreshTrigger}
              onEditDelivery={handleEditDelivery}
            />
          </div>
        </div>
      </main>
    </div>
  )
}

export default Deliveries