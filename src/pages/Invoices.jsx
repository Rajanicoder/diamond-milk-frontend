import { useEffect, useRef, useState } from 'react'
import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'
import InvoiceSummary from '../components/InvoiceSummary'
import InvoiceTable from '../components/InvoiceTable'
import InvoicePreviewModal from '../components/InvoicePreviewModal'
import InvoiceTemplate from '../components/InvoiceTemplate'
import {
  getInvoiceSummaryApi,
  getInvoiceTableApi,
} from '../services/invoiceService'
import { getSettingsApi } from '../services/settingsService'

function Invoices() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [summary, setSummary] = useState(null)
  const [rows, setRows] = useState([])
  const [settings, setSettings] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedInvoice, setSelectedInvoice] = useState(null)
  const [downloadInvoice, setDownloadInvoice] = useState(null)

  const hiddenInvoiceRef = useRef(null)

  const currentDate = new Date()
  const [selectedMonth, setSelectedMonth] = useState(currentDate.getMonth() + 1)
  const [selectedYear, setSelectedYear] = useState(currentDate.getFullYear())

  const fetchInvoices = async () => {
    try {
      setLoading(true)
      setError('')

      const [summaryRes, tableRes, settingsRes] = await Promise.all([
        getInvoiceSummaryApi(selectedMonth, selectedYear),
        getInvoiceTableApi(selectedMonth, selectedYear),
        getSettingsApi(),
      ])

      setSummary(summaryRes.data || null)
      setRows(tableRes.data || [])
      setSettings(settingsRes.data || null)
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || 'Failed to fetch invoices')
      setSummary(null)
      setRows([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchInvoices()
  }, [selectedMonth, selectedYear])

  const handleViewInvoice = (invoice) => {
    setSelectedInvoice(invoice)
  }

  const handleCloseInvoice = () => {
    setSelectedInvoice(null)
  }

  const handleDownloadInvoice = async (invoice) => {
    setDownloadInvoice(invoice)

    setTimeout(async () => {
      const element = hiddenInvoiceRef.current
      if (!element) {
        setDownloadInvoice(null)
        return
      }

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
      })

      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF('p', 'mm', 'a4')

      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = pdf.internal.pageSize.getHeight()
      const imgWidth = pdfWidth
      const imgHeight = (canvas.height * imgWidth) / canvas.width

      let heightLeft = imgHeight
      let position = 0

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
      heightLeft -= pdfHeight

      while (heightLeft > 0) {
        position = heightLeft - imgHeight
        pdf.addPage()
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
        heightLeft -= pdfHeight
      }

      pdf.save(`${invoice.invoiceNo}.pdf`)
      setDownloadInvoice(null)
    }, 200)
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
          title="Invoices / Billing"
          subtitle="Manage generated bills and invoice records"
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-slate-700 bg-slate-800 p-4 md:flex-row md:items-end">
          <div className="w-full">
            <label className="mb-2 block text-sm text-slate-400">Select Month</label>
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none"
            >
              <option value={1}>January</option>
              <option value={2}>February</option>
              <option value={3}>March</option>
              <option value={4}>April</option>
              <option value={5}>May</option>
              <option value={6}>June</option>
              <option value={7}>July</option>
              <option value={8}>August</option>
              <option value={9}>September</option>
              <option value={10}>October</option>
              <option value={11}>November</option>
              <option value={12}>December</option>
            </select>
          </div>

          <div className="w-full">
            <label className="mb-2 block text-sm text-slate-400">Select Year</label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none"
            >
              <option value={2025}>2025</option>
              <option value={2026}>2026</option>
              <option value={2027}>2027</option>
              <option value={2028}>2028</option>
            </select>
          </div>

          <div className="w-full md:w-auto">
            <button
              onClick={fetchInvoices}
              className="w-full rounded-xl bg-cyan-500 px-4 py-3 font-semibold text-slate-950 md:w-auto"
            >
              Apply Filter
            </button>
          </div>
        </div>

        <InvoiceSummary summary={summary} loading={loading} />

        <div className="mt-6">
          <InvoiceTable
            rows={rows}
            loading={loading}
            error={error}
            onViewInvoice={handleViewInvoice}
            onDownloadInvoice={handleDownloadInvoice}
          />
        </div>
      </main>

      <InvoicePreviewModal
        invoice={selectedInvoice}
        settings={settings}
        isOpen={!!selectedInvoice}
        onClose={handleCloseInvoice}
      />

      {downloadInvoice && (
        <div className="fixed -left-[99999px] top-0">
          <div ref={hiddenInvoiceRef} className="w-[900px] bg-white">
            <InvoiceTemplate invoice={downloadInvoice} settings={settings} />
          </div>
        </div>
      )}
    </div>
  )
}

export default Invoices