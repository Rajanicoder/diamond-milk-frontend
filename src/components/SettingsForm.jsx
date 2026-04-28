import { useEffect, useState } from 'react'
import { getSettingsApi, saveSettingsApi } from '../services/settingsService'
import { useTheme } from '../context/ThemeContext'

function SettingsForm() {
  const { applyTheme, refreshTheme } = useTheme()

  const [formData, setFormData] = useState({
    agencyName: '',
    phone: '',
    email: '',
    gstNumber: '',
    address: '',
    fullCreamRate: 0,
    tonedMilkRate: 0,
    cowMilkRate: 0,
    buffaloMilkRate: 0,
    currency: 'INR',
    language: 'English',
    primaryColor: '#06b6d4',
    backgroundColor: '#020617',
    textColor: '#ffffff',
    cardColor: '#0f172a',
  })

  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        setLoading(true)
        const response = await getSettingsApi()
        const data = response?.data || response || {}

        const updatedFormData = {
          agencyName: data.agencyName || '',
          phone: data.phone || '',
          email: data.email || '',
          gstNumber: data.gstNumber || '',
          address: data.address || '',
          fullCreamRate: data.fullCreamRate || 0,
          tonedMilkRate: data.tonedMilkRate || 0,
          cowMilkRate: data.cowMilkRate || 0,
          buffaloMilkRate: data.buffaloMilkRate || 0,
          currency: data.currency || 'INR',
          language: data.language || 'English',
          primaryColor: data.primaryColor || '#06b6d4',
          backgroundColor: data.backgroundColor || '#020617',
          textColor: data.textColor || '#ffffff',
          cardColor: data.cardColor || '#0f172a',
        }

        setFormData(updatedFormData)
        applyTheme(updatedFormData)
      } catch (error) {
        console.error('Failed to fetch settings:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchSettings()
  }, [applyTheme])

  const handleChange = (e) => {
    const { name, value } = e.target
    const updatedData = { ...formData, [name]: value }
    setFormData(updatedData)

    if (
      name === 'primaryColor' ||
      name === 'backgroundColor' ||
      name === 'textColor' ||
      name === 'cardColor'
    ) {
      applyTheme(updatedData)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      setSaving(true)

      const response = await saveSettingsApi(formData)
      const savedData = response?.data || response || formData

      setFormData((prev) => ({
        ...prev,
        ...savedData,
      }))

      applyTheme(savedData)
      await refreshTheme()

      alert('Settings saved successfully')
    } catch (error) {
      console.error('Failed to save settings:', error)
      alert('Failed to save settings')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div
        className="rounded-2xl border p-6"
        style={{
          backgroundColor: 'var(--card-color)',
          borderColor: 'var(--border-color)',
          color: 'var(--text-color)',
        }}
      >
        Loading settings...
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div
        className="rounded-2xl border p-6"
        style={{
          backgroundColor: 'var(--card-color)',
          borderColor: 'var(--border-color)',
        }}
      >
        <h2
          className="mb-6 text-xl font-bold"
          style={{ color: 'var(--text-color)' }}
        >
          Agency Details
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <input
            type="text"
            name="agencyName"
            placeholder="Agency Name"
            value={formData.agencyName}
            onChange={handleChange}
            className="rounded-xl border px-4 py-3 outline-none"
            style={{
              backgroundColor: 'var(--background-color)',
              borderColor: 'var(--border-color)',
              color: 'var(--text-color)',
            }}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            className="rounded-xl border px-4 py-3 outline-none"
            style={{
              backgroundColor: 'var(--background-color)',
              borderColor: 'var(--border-color)',
              color: 'var(--text-color)',
            }}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="rounded-xl border px-4 py-3 outline-none"
            style={{
              backgroundColor: 'var(--background-color)',
              borderColor: 'var(--border-color)',
              color: 'var(--text-color)',
            }}
          />

          <input
            type="text"
            name="gstNumber"
            placeholder="GST Number"
            value={formData.gstNumber}
            onChange={handleChange}
            className="rounded-xl border px-4 py-3 outline-none"
            style={{
              backgroundColor: 'var(--background-color)',
              borderColor: 'var(--border-color)',
              color: 'var(--text-color)',
            }}
          />

          <input
            type="text"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            className="rounded-xl border px-4 py-3 outline-none md:col-span-2"
            style={{
              backgroundColor: 'var(--background-color)',
              borderColor: 'var(--border-color)',
              color: 'var(--text-color)',
            }}
          />
        </div>
      </div>

      <div
        className="rounded-2xl border p-6"
        style={{
          backgroundColor: 'var(--card-color)',
          borderColor: 'var(--border-color)',
        }}
      >
        <h2
          className="mb-6 text-xl font-bold"
          style={{ color: 'var(--text-color)' }}
        >
          Theme Settings
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div>
            <label
              className="mb-2 block text-sm"
              style={{ color: 'var(--muted-text)' }}
            >
              Primary Color
            </label>
            <input
              type="color"
              name="primaryColor"
              value={formData.primaryColor}
              onChange={handleChange}
              className="h-14 w-full cursor-pointer rounded-xl border p-2"
              style={{
                backgroundColor: 'var(--background-color)',
                borderColor: 'var(--border-color)',
              }}
            />
          </div>

          <div>
            <label
              className="mb-2 block text-sm"
              style={{ color: 'var(--muted-text)' }}
            >
              Background Color
            </label>
            <input
              type="color"
              name="backgroundColor"
              value={formData.backgroundColor}
              onChange={handleChange}
              className="h-14 w-full cursor-pointer rounded-xl border p-2"
              style={{
                backgroundColor: 'var(--background-color)',
                borderColor: 'var(--border-color)',
              }}
            />
          </div>

          <div>
            <label
              className="mb-2 block text-sm"
              style={{ color: 'var(--muted-text)' }}
            >
              Text Color
            </label>
            <input
              type="color"
              name="textColor"
              value={formData.textColor}
              onChange={handleChange}
              className="h-14 w-full cursor-pointer rounded-xl border p-2"
              style={{
                backgroundColor: 'var(--background-color)',
                borderColor: 'var(--border-color)',
              }}
            />
          </div>

          <div>
            <label
              className="mb-2 block text-sm"
              style={{ color: 'var(--muted-text)' }}
            >
              Card Color
            </label>
            <input
              type="color"
              name="cardColor"
              value={formData.cardColor}
              onChange={handleChange}
              className="h-14 w-full cursor-pointer rounded-xl border p-2"
              style={{
                backgroundColor: 'var(--background-color)',
                borderColor: 'var(--border-color)',
              }}
            />
          </div>
        </div>

        <div
          className="mt-6 rounded-2xl border p-4"
          style={{
            backgroundColor: formData.cardColor,
            borderColor: 'var(--border-color)',
            color: formData.textColor,
          }}
        >
          <p className="text-sm">Theme Preview</p>
          <h3 className="mt-2 text-xl font-bold">Diamond Milk Agency</h3>
          <button
            type="button"
            className="mt-4 rounded-xl px-4 py-2 font-semibold"
            style={{
              backgroundColor: formData.primaryColor,
              color: formData.backgroundColor,
            }}
          >
            Preview Button
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={saving}
        className="rounded-xl px-6 py-3 font-semibold transition"
        style={{
          backgroundColor: 'var(--primary-color)',
          color: 'var(--background-color)',
        }}
      >
        {saving ? 'Saving...' : 'Save Settings'}
      </button>
    </form>
  )
}

export default SettingsForm