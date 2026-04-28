function StatsCard({ title, value, subText }) {
  return (
    <div
      className="rounded-2xl border p-5"
      style={{
        backgroundColor: 'var(--card-color)',
        borderColor: 'var(--border-color)',
      }}
    >
      <p className="text-sm" style={{ color: 'var(--muted-text)' }}>
        {title}
      </p>
      <h3
        className="mt-2 text-2xl font-bold"
        style={{ color: 'var(--text-color)' }}
      >
        {value}
      </h3>
      <p className="mt-2 text-sm" style={{ color: 'var(--muted-text-2)' }}>
        {subText}
      </p>
    </div>
  )
}

export default StatsCard