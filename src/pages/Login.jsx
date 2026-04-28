import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!formData.email || !formData.password) {
      setError('Please enter email and password')
      return
    }

    try {
      setLoading(true)

      const response = await login(formData)

      if (!response.success) {
        setError(response.message || 'Login failed')
        return
      }

      navigate('/dashboard')
    } catch (err) {
      setError('Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="flex min-h-screen items-center justify-center px-4"
      style={{ backgroundColor: 'var(--background-color)' }}
    >
      <div
        className="w-full max-w-md rounded-3xl border p-6 shadow-2xl sm:p-8"
        style={{
          backgroundColor: 'var(--card-color)',
          borderColor: 'var(--border-color)',
        }}
      >
        <div className="text-center">
          <h1
            className="text-3xl font-bold"
            style={{ color: 'var(--text-color)' }}
          >
            Diamond Milk Agency
          </h1>

          <p className="mt-2 text-sm" style={{ color: 'var(--muted-text)' }}>
            Login to manage deliveries, billing and shop accounts
          </p>
        </div>

        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label
              className="mb-2 block text-sm font-medium"
              style={{ color: 'var(--muted-text)' }}
            >
              Email
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className="w-full rounded-xl border px-4 py-3 outline-none"
              style={{
                backgroundColor: 'var(--background-color)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-color)',
              }}
            />
          </div>

          <div>
            <label
              className="mb-2 block text-sm font-medium"
              style={{ color: 'var(--muted-text)' }}
            >
              Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              className="w-full rounded-xl border px-4 py-3 outline-none"
              style={{
                backgroundColor: 'var(--background-color)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-color)',
              }}
            />
          </div>

          {error && <p className="text-sm font-medium text-red-400">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="block w-full rounded-xl px-4 py-3 text-center font-semibold disabled:cursor-not-allowed disabled:opacity-60"
            style={{
              backgroundColor: 'var(--primary-color)',
              color: 'var(--background-color)',
            }}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>

          <p
            className="text-center text-sm"
            style={{ color: 'var(--muted-text)' }}
          >
            Don&apos;t have an account?{' '}
            <Link
              to="/signup"
              className="font-semibold"
              style={{ color: 'var(--primary-color)' }}
            >
              Sign Up
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Login