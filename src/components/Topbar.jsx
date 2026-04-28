import { Menu } from 'lucide-react'

function Topbar({ title, subtitle, onMenuClick }) {
  return (
    <div
      className="mb-6 flex items-center justify-between rounded-2xl border px-4 py-4 md:px-6"
      style={{
        backgroundColor: 'var(--card-color)',
        borderColor: 'var(--border-color)',
      }}
    >
      <div>
        <p className="text-sm" style={{ color: 'var(--muted-text)' }}>
          {subtitle}
        </p>
        <h1
          className="text-2xl font-bold md:text-3xl"
          style={{ color: 'var(--text-color)' }}
        >
          {title}
        </h1>
      </div>

      <button
        onClick={onMenuClick}
        className="rounded-xl border p-3 lg:hidden"
        style={{
          borderColor: 'var(--border-color)',
          backgroundColor: 'var(--background-color)',
          color: 'var(--text-color)',
        }}
      >
        <Menu size={20} />
      </button>
    </div>
  )
}

export default Topbar