import styles from './ResultsPage.module.css'

const extractedFields = [
  { key: 'Invoice No.', value: 'INV-2024-00847', flagged: false },
  { key: 'Invoice Date', value: '14 Mar 2025', flagged: false },
  { key: 'Qty (Invoice)', value: '500 units', flagged: true },
  { key: 'Qty (Bill of Lading)', value: '480 units ⚠', flagged: true },
  { key: 'Total Value', value: 'USD 12,000', flagged: false },
  { key: 'Unit Value', value: 'USD 24.00 ⚠', flagged: true },
  { key: 'HS Code', value: '8471.30.00', flagged: false },
  { key: 'Incoterms', value: 'FOB Shenzhen', flagged: false },
  { key: 'Gross Weight', value: '620 KG', flagged: false },
  { key: 'B/L Number', value: 'MSCSH240934721', flagged: false },
]

const flags = [
  {
    type: 'error',
    label: 'Mismatch',
    text: 'Quantity discrepancy detected. Invoice states 500 units. Bill of Lading states 480 units. A difference of 20 units must be resolved before customs submission.',
  },
  {
    type: 'warning',
    label: 'Value Anomaly',
    text: 'Unit value below market average. Declared unit price USD 24.00 is 42% below average market rate for HS Code 8471. Possible undervaluation — verify with supplier invoice.',
  },
  {
    type: 'info',
    label: 'All Clear',
    text: 'HS Code validated. HS Code 8471.30.00 is consistent with product description "Laptop Computers." No tariff classification issues detected.',
  },
  {
    type: 'info',
    label: 'All Clear',
    text: 'All mandatory fields including shipper, consignee, origin, destination, and Incoterms are present and consistent across documents.',
  },
]

const shipmentInfo = [
  { label: 'Shipper', value: 'Apex Electronics Ltd.' },
  { label: 'Consignee', value: 'TechMart India Pvt. Ltd.' },
  { label: 'Origin', value: 'Shenzhen, China' },
  { label: 'Destination', value: 'Mumbai, India' },
  { label: 'HS Code', value: '8471.30.00' },
  { label: 'Vessel', value: 'MSC AURORA — VOY 047W' },
]

export default function ResultsPage({ goTo }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <div>
          <h2>Analysis Complete</h2>
          <p>Processed 2 documents in 38 seconds · 10 fields extracted · 2 issues flagged</p>
        </div>
      </div>

      <div className={`${styles.verdictCard} ${styles.review}`}>
        <div>
          <div className={styles.scoreLabel}>Risk Score</div>
          <div className={styles.score}>62</div>
        </div>
        <div className={styles.verdictBadge}>Needs Review</div>
        <div className={styles.verdictDesc}>
          <h3>Shipment requires agent review before clearance</h3>
          <p>Quantity mismatch detected between Invoice and Bill of Lading. Declared unit value appears below market average for HS Code 8471. Resolve flagged items before submission.</p>
        </div>
      </div>

      <div className={styles.infoStrip}>
        {shipmentInfo.map((item) => (
          <div key={item.label} className={styles.infoItem}>
            <span className={styles.infoLabel}>{item.label}</span>
            <span className={styles.infoVal}>{item.value}</span>
          </div>
        ))}
      </div>

      <div className={styles.grid}>
        <div className={styles.panel}>
          <div className={styles.panelTitle}>Extracted Fields</div>
          {extractedFields.map((f) => (
            <div key={f.key} className={`${styles.fieldRow} ${f.flagged ? styles.flagged : ''}`}>
              <span className={styles.fieldKey}>{f.key}</span>
              <span className={`${styles.fieldVal} ${f.flagged ? styles.amber : ''}`}>{f.value}</span>
            </div>
          ))}
        </div>

        <div className={styles.panel}>
          <div className={styles.panelTitle}>Flags & Findings</div>
          {flags.map((f, i) => (
            <div key={i} className={`${styles.flagItem} ${styles[f.type]}`}>
              <div className={`${styles.flagLabel} ${styles[f.type + 'Label']}`}>{f.label}</div>
              <div className={styles.flagText}>{f.text}</div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.actions}>
        <button className={styles.btnSecondary} onClick={() => goTo('upload')}>Upload New</button>
        <button className={styles.btnPrimary} onClick={() => goTo('form')}>Auto-Fill Declaration →</button>
      </div>
    </div>
  )
}
