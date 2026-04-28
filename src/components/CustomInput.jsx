function CustomInput({
  type = 'text',
  name = '',
  placeholder = '',
  value,
  onChange,
  className = '',
  defaultValue,
}) {
  return (
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      defaultValue={defaultValue}
      className={`w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none ${className}`}
    />
  )
}

export default CustomInput