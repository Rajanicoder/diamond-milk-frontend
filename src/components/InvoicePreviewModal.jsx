import { useRef } from 'react'
import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'
import InvoiceTemplate from './InvoiceTemplate'

function InvoicePreviewModal({ invoice, settings, isOpen, onClose }) {
  const invoiceRef = useRef(null)

  if (!isOpen || !invoice) return null

  const handlePrint = () => {
    const printContents = invoiceRef.current?.innerHTML
    const printWindow = window.open('', '_blank', 'width=1000,height=800')

    if (!printWindow || !printContents) return

    printWindow.document.open()
    printWindow.document.write(`
      <html>
        <head>
          <title>${invoice.invoiceNo}</title>
          <style>
            * { box-sizing: border-box; }
            body {
              margin: 0;
              padding: 24px;
              font-family: Arial, sans-serif;
              background: #ffffff;
              color: #111827;
            }
            .print-wrapper {
              max-width: 1000px;
              margin: 0 auto;
            }
            table {
              width: 100%;
              border-collapse: collapse;
            }
            th, td {
              border: 1px solid #d1d5db;
              padding: 12px;
              text-align: left;
            }
          </style>
        </head>
        <body>
          <div class="print-wrapper">
            ${printContents}
          </div>
        </body>
      </html>
    `)
    printWindow.document.close()

    printWindow.onload = () => {
      printWindow.focus()
      printWindow.print()
      printWindow.close()
    }
  }

  const handleDownloadPdf = async () => {
    const element = invoiceRef.current
    if (!element) return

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
  }

  return (
    <div className="fixed inset-0 z-[9999] bg-black/70 p-4">
      <div className="mx-auto flex max-h-[95vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-slate-900 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700 bg-slate-900 px-6 py-4">
          <h3 className="text-xl font-bold text-white">Invoice Preview</h3>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handlePrint}
              className="rounded-xl bg-cyan-500 px-4 py-2 font-semibold text-slate-950"
            >
              Print
            </button>

            <button
              type="button"
              onClick={handleDownloadPdf}
              className="rounded-xl bg-slate-700 px-4 py-2 font-semibold text-white"
            >
              Download PDF
            </button>

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-600 px-4 py-2 font-semibold text-white"
            >
              Close
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-slate-100 p-6">
          <div ref={invoiceRef}>
            <InvoiceTemplate invoice={invoice} settings={settings} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default InvoicePreviewModal