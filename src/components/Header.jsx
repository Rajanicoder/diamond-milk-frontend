function Header() {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-sm" style={{ color: 'var(--muted-text)' }}>
          Welcome back
        </p>
        <h2
          className="text-2xl font-bold md:text-3xl"
          style={{ color: 'var(--text-color)' }}
        >
          Delivery & Accounting Dashboard
        </h2>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          placeholder="Search shop or salesman"
          className="w-full rounded-xl border px-4 py-3 outline-none sm:w-72"
          style={{
            backgroundColor: 'var(--card-color)',
            borderColor: 'var(--border-color)',
            color: 'var(--text-color)',
          }}
        />
        <button
          className="rounded-xl px-5 py-3 font-semibold"
          style={{
            backgroundColor: 'var(--primary-color)',
            color: 'var(--background-color)',
          }}
        >
          Add Delivery
        </button>
      </div>
    </div>
  )
}

export default Header