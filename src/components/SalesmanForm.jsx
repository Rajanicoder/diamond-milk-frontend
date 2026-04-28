import { useEffect, useState } from 'react'
import CustomInput from './CustomInput'
import CustomButton from './CustomButton'
import { createSalesmanApi, updateSalesmanApi } from '../services/salesmanService'

function SalesmanForm({ onSalesmanSaved, editSalesman, clearEditSalesman }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    routeName: '',
    vehicleNumber: '',
    isActive: true,
  })

  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (editSalesman) {
      setFormData({
        name: editSalesman.name || '',
        phone: editSalesman.phone || '',
        routeName: editSalesman.routeName || '',
        vehicleNumber: editSalesman.vehicleNumber || '',
        isActive: editSalesman.isActive ?? true,
      })
      setMessage('')
      setError('')
    } else {
      setFormData({
        name: '',
        phone: '',
        routeName: '',
        vehicleNumber: '',
        isActive: true,
      })
    }
  }, [editSalesman])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      routeName: '',
      vehicleNumber: '',
      isActive: true,
    })
    setMessage('')
    setError('')
    clearEditSalesman?.()
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    setError('')

    try {
      if (!formData.name || !formData.phone || !formData.routeName || !formData.vehicleNumber) {
        setError('Please fill all required fields')
        setLoading(false)
        return
      }

      let response

      if (editSalesman?._id) {
        response = await updateSalesmanApi(editSalesman._id, formData)
        setMessage(response.message || 'Salesman updated successfully')
      } else {
        response = await createSalesmanApi(formData)
        setMessage(response.message || 'Salesman created successfully')
      }

      resetForm()
      onSalesmanSaved?.()
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-800 p-5 md:p-6">
      <h3 className="text-xl font-bold text-white">
        {editSalesman ? 'Edit Salesman' : 'Add Salesman'}
      </h3>

      <p className="mt-1 text-sm text-slate-400">
        Add delivery staff details and route information
      </p>

      <form onSubmit={handleSubmit} className="mt-5 grid gap-4">
        <CustomInput
          name="name"
          placeholder="Salesman name"
          value={formData.name}
          onChange={handleChange}
        />

        <CustomInput
          name="phone"
          placeholder="Phone number"
          value={formData.phone}
          onChange={handleChange}
        />

        <CustomInput
          name="routeName"
          placeholder="Route name"
          value={formData.routeName}
          onChange={handleChange}
        />

        <CustomInput
          name="vehicleNumber"
          placeholder="Vehicle number"
          value={formData.vehicleNumber}
          onChange={handleChange}
        />

        <label className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white">
          <input
            type="checkbox"
            name="isActive"
            checked={formData.isActive}
            onChange={handleChange}
          />
          Active Status
        </label>

        {message && (
          <p className="rounded-lg bg-green-500/15 px-3 py-2 text-sm text-green-400">
            {message}
          </p>
        )}

        {error && (
          <p className="rounded-lg bg-red-500/15 px-3 py-2 text-sm text-red-400">
            {error}
          </p>
        )}

        <div className="flex gap-3">
          <CustomButton
            text={
              loading
                ? editSalesman
                  ? 'Updating...'
                  : 'Saving...'
                : editSalesman
                ? 'Update Salesman'
                : 'Save Salesman'
            }
            type="submit"
            className="w-full"
          />

          {editSalesman && (
            <button
              type="button"
              onClick={resetForm}
              className="w-full rounded-xl border border-slate-600 bg-slate-700 px-4 py-3 font-semibold text-white"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  )
}

export default SalesmanForm