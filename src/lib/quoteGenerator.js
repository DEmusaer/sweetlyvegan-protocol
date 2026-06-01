/**
 * One-Click Quote Generator
 * Generates professional PDF quotes with Sweetlyvegan Protocol branding
 * Using browser's built-in capabilities (no jspdf dependency needed for MVP)
 */

/**
 * Generate a printable quote in a new tab
 */
export function openQuoteInNewTab(load) {
  const margin = (parseFloat(load.customer_quote || load.quote) || 0) - 
                 (parseFloat(load.carrier_cost || load.cost) || 0)

  const doc = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Sweetlyvegan Protocol — Quote</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Inter', sans-serif;
      background: #0a1f1b;
      color: #f2f5f4;
      padding: 40px;
    }
    .quote-container {
      max-width: 800px;
      margin: 0 auto;
      background: rgba(255,255,255,0.03);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255,255,255,0.06);
      border-radius: 24px;
      padding: 48px;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 40px;
      padding-bottom: 32px;
      border-bottom: 1px solid rgba(52, 160, 136, 0.3);
    }
    .logo h1 {
      font-size: 28px;
      font-weight: 700;
      background: linear-gradient(135deg, #5fc4ae, #34a088, #d4a853);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    .logo .sub {
      font-size: 11px;
      color: rgba(255,255,255,0.35);
      letter-spacing: 0.1em;
      text-transform: uppercase;
      margin-top: 4px;
    }
    .quote-title {
      text-align: right;
    }
    .quote-title h2 {
      font-size: 32px;
      font-weight: 700;
      color: #34a088;
    }
    .quote-title .id {
      font-size: 12px;
      color: rgba(255,255,255,0.4);
      font-family: monospace;
    }
    .details-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
      margin-bottom: 40px;
    }
    .detail-item label {
      font-size: 11px;
      color: rgba(255,255,255,0.4);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      display: block;
      margin-bottom: 6px;
    }
    .detail-item .value {
      font-size: 16px;
      font-weight: 500;
      color: white;
    }
    .pricing-box {
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(52, 160, 136, 0.2);
      border-radius: 16px;
      padding: 28px 32px;
      margin-bottom: 40px;
    }
    .pricing-box h3 {
      font-size: 14px;
      font-weight: 600;
      color: #34a088;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-bottom: 20px;
    }
    .pricing-row {
      display: flex;
      justify-content: space-between;
      padding: 10px 0;
      font-size: 15px;
    }
    .pricing-row.total {
      border-top: 1px solid rgba(52, 160, 136, 0.3);
      margin-top: 8px;
      padding-top: 16px;
      font-weight: 700;
      font-size: 18px;
      color: #34a088;
    }
    .footer {
      text-align: center;
      padding-top: 32px;
      border-top: 1px solid rgba(255,255,255,0.06);
      font-size: 11px;
      color: rgba(255,255,255,0.3);
    }
    .footer strong {
      color: rgba(255,255,255,0.5);
    }
    @media print {
      body { background: white; color: #111; padding: 0; }
      .quote-container { box-shadow: none; border: 1px solid #ddd; background: white; }
      .detail-item .value { color: #111; }
      .logo h1 { -webkit-text-fill-color: #267a68; }
    }
  </style>
</head>
<body>
  <div class="quote-container" id="quote">
    <div class="header">
      <div class="logo">
        <h1>Sweetlyvegan Protocol</h1>
        <div class="sub">Class 42 Technology Provider</div>
      </div>
      <div class="quote-title">
        <h2>LOGISTICS QUOTE</h2>
        <div class="id">${load.id || 'SP-' + Date.now().toString(36).toUpperCase()}</div>
      </div>
    </div>

    <div class="details-grid">
      <div class="detail-item">
        <label>Customer</label>
        <div class="value">${load.shipper_name || load.shipper || '—'}</div>
      </div>
      <div class="detail-item">
        <label>Date</label>
        <div class="value">${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
      </div>
      <div class="detail-item">
        <label>Pickup</label>
        <div class="value">${load.pickup || '—'}</div>
      </div>
      <div class="detail-item">
        <label>Dropoff</label>
        <div class="value">${load.dropoff || '—'}</div>
      </div>
    </div>

    <div class="pricing-box">
      <h3>Price Breakdown</h3>
      <div class="pricing-row">
        <span>Customer Quote</span>
        <span>£${(parseFloat(load.customer_quote || load.quote) || 0).toFixed(2)}</span>
      </div>
      <div class="pricing-row">
        <span>Carrier Cost</span>
        <span>£${(parseFloat(load.carrier_cost || load.cost) || 0).toFixed(2)}</span>
      </div>
      <div class="pricing-row total">
        <span>Net Margin</span>
        <span>£${margin.toFixed(2)}</span>
      </div>
    </div>

    <div class="footer">
      <strong>Sweetlyvegan Protocol Ltd.</strong><br>
      Registered Class 35 &amp; 42 · Vegan-Compliant Logistics<br>
      This quote is valid for 14 days. Subject to terms and conditions.
    </div>
  </div>
  <script>
    window.onload = function() { window.print(); }
  </script>
</body>
</html>`

  const win = window.open('', '_blank')
  if (win) {
    win.document.write(doc)
    win.document.close()
  }
}

/**
 * Download quote as a printable HTML file (opens print dialog)
 */
export function downloadQuote(load) {
  openQuoteInNewTab(load)
}