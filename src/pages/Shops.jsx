import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'
import ShopForm from '../components/ShopForm'
import ShopTable from '../components/ShopTable'

function Shops() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [refreshTrigger, setRefreshTrigger] = useState(0)
  const [editShop, setEditShop] = useState(null)

  const handleShopCreated = () => {
    setRefreshTrigger((prev) => prev + 1)
  }

  const handleEditShop = (shop) => {
    setEditShop(shop)
  }

  const clearEditShop = () => {
    setEditShop(null)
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
          title="Shops Management"
          subtitle="Manage your shop records"
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <div>
            <ShopForm
              onShopCreated={handleShopCreated}
              editShop={editShop}
              clearEditShop={clearEditShop}
            />
          </div>

          <div className="xl:col-span-2">
            <ShopTable
              refreshTrigger={refreshTrigger}
              onEditShop={handleEditShop}
            />
          </div>
        </div>
      </main>
    </div>
  )
}

export default Shops