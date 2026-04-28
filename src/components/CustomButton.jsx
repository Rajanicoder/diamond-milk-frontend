function CustomButton({
  text = 'Button',
  type = 'button',
  onClick,
  className = '',
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`rounded-xl bg-cyan-500 px-4 py-3 font-semibold text-slate-950 transition hover:opacity-90 ${className}`}
    >
      {text}
    </button>
  )
}

export default CustomButton