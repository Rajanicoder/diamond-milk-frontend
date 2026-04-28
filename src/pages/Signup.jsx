import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Signup() {
  const navigate = useNavigate()
  const { signup } = useAuth()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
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
    setSuccess('')

    if (
      !formData.name ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError('Please fill all fields')
      return
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    try {
      setLoading(true)

      const response = await signup(formData)

      if (!response.success) {
        setError(response.message || 'Signup failed')
        return
      }

      setSuccess(response.message || 'Signup successful')

      setTimeout(() => {
        navigate('/dashboard')
      }, 1000)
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
            Create Account
          </h1>

          <p className="mt-2 text-sm" style={{ color: 'var(--muted-text)' }}>
            Sign up to access your milk agency dashboard
          </p>
        </div>

        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label
              className="mb-2 block text-sm font-medium"
              style={{ color: 'var(--muted-text)' }}
            >
              Full Name
            </label>

            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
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
              placeholder="Enter password"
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

          <div>
            <label
              className="mb-2 block text-sm font-medium"
              style={{ color: 'var(--muted-text)' }}
            >
              Confirm Password
            </label>

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm password"
              value={formData.confirmPassword}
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

          {success && (
            <p className="text-sm font-medium text-green-400">{success}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="block w-full rounded-xl px-4 py-3 text-center font-semibold disabled:cursor-not-allowed disabled:opacity-60"
            style={{
              backgroundColor: 'var(--primary-color)',
              color: 'var(--background-color)',
            }}
          >
            {loading ? 'Creating Account...' : 'Sign Up'}
          </button>

          <p
            className="text-center text-sm"
            style={{ color: 'var(--muted-text)' }}
          >
            Already have an account?{' '}
            <Link
              to="/"
              className="font-semibold"
              style={{ color: 'var(--primary-color)' }}
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Signup