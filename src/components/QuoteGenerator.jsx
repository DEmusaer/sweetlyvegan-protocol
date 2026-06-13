import { useCallback, useState } from 'react'

export default function QuoteGenerator({ load }) {
  const [generating, setGenerating] = useState(false)

  const generateQuote = useCallback(async () => {
    if (!load || !load.shipper) return
    setGenerating(true)

    try {
      const { default: jsPDF } = await import('jspdf')
      const doc = new jsPDF({ format: 'a4', unit: 'mm' })

      // ── Brand colours ──
      const green = '#0a1f1b'
      const greenLight = '#267a68'
      const greenAccent = '#34a088'
      const gold = '#d4a853'
      const white = '#ffffff'
      const muted = '#7a9e94'

      // ── Helper: hex → RGB object ──
      const hexToRgb = (hex) => {
        const r = parseInt(hex.slice(1, 3), 16)
        const g = parseInt(hex.slice(3, 5), 16)
        const b = parseInt(hex.slice(5, 7), 16)
        return { r, g, b }
      }

      const bg = hexToRgb(green)
      const accent = hexToRgb(greenLight)

      // ── Full-page background ──
      doc.setFillColor(bg.r, bg.g, bg.b)
      doc.rect(0, 0, 210, 297, 'F')

      // ── Top decorative band ──
      doc.setFillColor(accent.r, accent.g, accent.b)
      doc.rect(0, 0, 210, 6, 'F')

      // ── Header section ──
      doc.setFillColor(accent.r, accent.g, accent.b)
      doc.rect(0, 6, 210, 48, 'F')

      // Protocol logo (text-based)
      doc.setTextColor(gold)
      doc.setFontSize(26)
      doc.setFont('helvetica', 'bold')
      doc.text('Sweetlyvegan', 105, 28, { align: 'center' })
      doc.setFontSize(8)
      doc.setTextColor(white)
      doc.setFont('helvetica', 'normal')
      doc.text('P R O T O C O L', 105, 35, { align: 'center', charSpace: 4 })
      doc.setFontSize(7)
      doc.setTextColor(muted)
      doc.text('Logistics Technology Provider · Class 35 & 42', 105, 41, { align: 'center' })

      // ── Document title ──
      doc.setFontSize(18)
      doc.setFont('helvetica', 'bold')
      doc.setTextColor(gold)
      doc.text('PROFESSIONAL QUOTATION', 105, 72, { align: 'center' })
      doc.setDrawColor(greenAccent)
      doc.setLineWidth(0.5)
      doc.line(65, 76, 145, 76)

      // ── Quote metadata ──
      const metaTop = 86
      doc.setFontSize(9)
      doc.setFont('helvetica', 'bold')
      doc.setTextColor(muted)
      doc.text('Quote Ref:', 20, metaTop)
      doc.setFont('helvetica', 'normal')
      doc.setTextColor(white)
      doc.text(load.id || '—', 65, metaTop)

      doc.setFont('helvetica', 'bold')
      doc.setTextColor(muted)
      doc.text('Date Issued:', 110, metaTop)
      doc.setFont('helvetica', 'normal')
      doc.setTextColor(white)
      doc.text(new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }), 150, metaTop)

      const metaBottom = metaTop + 7
      doc.setFont('helvetica', 'bold')
      doc.setTextColor(muted)
      doc.text('Valid Until:', 20, metaBottom)
      doc.setFont('helvetica', 'normal')
      doc.setTextColor(white)
      const validUntil = new Date(Date.now() + 14 * 86400000)
      doc.text(validUntil.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }), 65, metaBottom)

      doc.setFont('helvetica', 'bold')
      doc.setTextColor(muted)
      doc.text('Payment Terms:', 110, metaBottom)
      doc.setFont('helvetica', 'normal')
      doc.setTextColor(white)
      doc.text('30 Days Net', 150, metaBottom)

      // ── Divider ──
      const divY = metaBottom + 10
      doc.setDrawColor(greenLight)
      doc.setLineWidth(0.3)
      doc.line(20, divY, 190, divY)

      // ── Shipment Details section ──
      let y = divY + 12
      doc.setFontSize(12)
      doc.setFont('helvetica', 'bold')
      doc.setTextColor(gold)
      doc.text('SHIPMENT DETAILS', 20, y)
      y += 10

      const details = [
        { label: 'Customer', value: load.shipper || '—' },
        { label: 'Pickup Location', value: load.pickup || '—' },
        { label: 'Dropoff Location', value: load.dropoff || '—' },
        { label: 'Service Classification', value: 'Vegan-Compliant Groupage' },
        { label: 'Carrier Type', value: 'Food-Grade / Clean Environment' },
        { label: 'Transit Mode', value: 'Road — UK Mainland' },
      ]

      // Background shading for detail rows
      let rowBg = false
      details.forEach((d) => {
        if (rowBg) {
          doc.setFillColor(accent.r, accent.g, accent.b)
          // set alpha
          doc.rect(20, y - 5, 170, 8, 'F')
        }
        doc.setFontSize(9)
        doc.setFont('helvetica', 'bold')
        doc.setTextColor(muted)
        doc.text(d.label, 24, y)
        doc.setFont('helvetica', 'normal')
        doc.setTextColor(white)
        doc.text(d.value, 95, y)
        y += 8
        rowBg = !rowBg
      })

      // ── Pricing section ──
      y += 10
      doc.setDrawColor(greenLight)
      doc.setLineWidth(0.3)
      doc.line(20, y, 190, y)
      y += 10
      doc.setFontSize(12)
      doc.setFont('helvetica', 'bold')
      doc.setTextColor(gold)
      doc.text('PRICING BREAKDOWN', 20, y)
      y += 10

      const quote = Number(load.quote) || 0
      const cost = Number(load.cost) || 0
      const margin = quote - cost
      const marginPct = quote > 0 ? ((margin / quote) * 100).toFixed(1) : '0.0'
      const vat = quote * 0.20
      const totalWithVat = quote + vat

      const pricingRows = [
        { label: 'Quoted Rate (excl. VAT)', value: `£${quote.toFixed(2)}` },
        { label: 'VAT (20%)', value: `£${vat.toFixed(2)}`, muted: true },
        { label: 'Total (incl. VAT)', value: `£${totalWithVat.toFixed(2)}`, bold: true },
      ]

      pricingRows.forEach((p) => {
        doc.setFontSize(10)
        doc.setFont('helvetica', p.bold ? 'bold' : 'normal')
        doc.setTextColor(p.muted ? muted : white)
        doc.text(p.label, 24, y)
        doc.setFont('helvetica', p.bold ? 'bold' : 'normal')
        doc.text(p.value, 160, y, { align: 'right' })
        y += 8
      })

      // ── Margin box ──
      y += 6
      doc.setFillColor(accent.r, accent.g, accent.b)
      doc.roundedRect(60, y, 90, 28, 3, 3, 'F')
      doc.setFontSize(9)
      doc.setFont('helvetica', 'bold')
      doc.setTextColor(white)
      doc.text('YOUR MARGIN', 105, y + 8, { align: 'center' })
      doc.setFontSize(20)
      doc.setTextColor(gold)
      const marginDisplay = margin >= 0 ? `£${margin.toFixed(2)}` : '—'
      doc.text(marginDisplay, 105, y + 23, { align: 'center' })
      doc.setFontSize(8)
      doc.setTextColor(muted)
      doc.text(`(${marginPct}% margin rate)`, 105, y + 14, { align: 'center' })

      // ── Terms section ──
      y += 40
      doc.setDrawColor(greenLight)
      doc.setLineWidth(0.3)
      doc.line(20, y, 190, y)
      y += 8
      doc.setFontSize(12)
      doc.setFont('helvetica', 'bold')
      doc.setTextColor(gold)
      doc.text('TERMS & CONDITIONS', 20, y)
      y += 10

      doc.setFontSize(8)
      doc.setFont('helvetica', 'normal')
      doc.setTextColor(muted)
      const terms = [
        '1. All loads are subject to carrier availability at time of booking.',
        '2. Vegan-compliant protocols require no cross-contamination guarantee from carrier.',
        '3. Payment due within 30 days of invoice date. Late payment subject to 4% over Bank of England base rate.',
        '4. Insurance: Goods in transit up to £10,000 standard. Additional cover available on request.',
        '5. Cancellation: Free within 24 hours of booking. After 24 hours, 50% of quoted rate applies.',
      ]
      terms.forEach((t) => {
        doc.text(t, 24, y)
        y += 6
      })

      // ── Footer ──
      const footY = 268
      doc.setFillColor(accent.r, accent.g, accent.b)
      doc.rect(0, footY - 3, 210, 29, 'F')

      doc.setFontSize(7)
      doc.setFont('helvetica', 'normal')
      doc.setTextColor(muted)
      doc.text('Sweetlyvegan Protocol Ltd · Registered Sole Trader · UK Logistics Technology Provider', 105, footY + 5, { align: 'center' })
      doc.text('Class 35 (Administration) · Class 42 (Software/Tech) · IP Protected', 105, footY + 10, { align: 'center' })

      doc.setFontSize(14)
      doc.setTextColor(gold)
      doc.text('🌱', 105, footY + 18, { align: 'center' })
      doc.setFontSize(6)
      doc.setTextColor(greenAccent)
      doc.text('100% Vegan-Compliant Logistics · Sustainable Supply Chain Protocol', 105, footY + 24, { align: 'center' })

      // ── Save ──
      doc.save(`Sweetlyvegan_Quote_${load.id || 'draft'}.pdf`)
    } catch (err) {
      console.error('Quote generation failed:', err)
    } finally {
      setGenerating(false)
    }
  }, [load])

  return (
    <button
      onClick={generateQuote}
      disabled={generating}
      className="protocol-btn"
      style={{
        padding: '6px 14px',
        fontSize: 12,
        fontWeight: 500,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        whiteSpace: 'nowrap',
        opacity: generating ? 0.6 : 1,
        cursor: generating ? 'wait' : 'pointer',
      }}
      title="Generate professional PDF quote"
    >
      {generating ? '⏳' : '📄'} {generating ? 'Generating...' : 'PDF Quote'}
    </button>
  )
}