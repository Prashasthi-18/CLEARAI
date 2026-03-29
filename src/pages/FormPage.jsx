import styles from './FormPage.module.css'

const formData = {
  shipper: [
    { label: 'Shipper Name', value: 'Apex Electronics Ltd.', ai: true },
    { label: 'Shipper Address', value: 'Unit 4, Futian District, Shenzhen, CN', ai: true },
    { label: 'Country of Origin', value: 'China', ai: true },
    { label: 'Invoice Number', value: 'INV-2024-00847', ai: true },
  ],
  consignee: [
    { label: 'Consignee Name', value: 'TechMart India Pvt. Ltd.', ai: true },
    { label: 'IEC / Tax ID', value: 'IEC0312XXXXX', ai: true },
    { label: 'Port of Destination', value: 'Nhava Sheva (INNSA1)', ai: true },
    { label: 'Port of Loading', value: 'Yantian, Shenzhen (CNYTN)', ai: true },
  ],
  goods: [
    { label: 'Description', value: 'Laptop Computers — Portable', ai: true },
    { label: 'HS Code', value: '8471.30.00', ai: true },
    { label: 'Quantity', value: '500 (Invoice) vs 480 (BL) — Confirm', ai: false, review: true },
    { label: 'Gross Weight', value: '620 KG', ai: true },
    { label: 'Declared Value', value: 'USD 12,000 (Unit: $24 — verify)', ai: false, review: true },
    { label: 'Incoterms', value: 'FOB Shenzhen', ai: true },
  ],
  transport: [
    { label: 'Bill of Lading No.', value: 'MSCSH240934721', ai: true },
    { label: 'Vessel / Flight', value: 'MSC AURORA — VOY 047W', ai: true },
    { label: 'Mode of Transport', value: 'Sea Freight', ai: true },
    { label: 'ETA Destination', value: '28 Mar 2025', ai: true },
  ],
}

function FormSection({ title, fields }) {
  return (
    <div className={styles.section}>
      <div className={styles.sectionTitle}>{title}</div>
      <div className={styles.fieldGrid}>
        {fields.map((f) => (
          <div key={f.label} className={styles.fieldWrap}>
            <label>
              {f.label}
              {f.ai && <span className={styles.aiBadge}>AI</span>}
              {f.review && <span className={styles.reviewBadge}>REVIEW</span>}
            </label>
            <input
              className={`${styles.input} ${f.ai ? styles.aiFilled : ''} ${f.review ? styles.needsReview : ''}`}
              defaultValue={f.value}
              readOnly={f.ai}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function FormPage({ goTo }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <h2>Customs Declaration Form</h2>
        <p>All fields pre-filled by ClearAI. Fields marked for review require agent confirmation before submission.</p>
      </div>

      <div className={styles.form}>
        <div className={styles.formHeader}>
          <h3>Import Customs Declaration</h3>
          <p>Form CB-7501 · Government of India — CBIC · Auto-filled by ClearAI</p>
        </div>

        <FormSection title="Shipper / Exporter Details" fields={formData.shipper} />
        <FormSection title="Consignee / Importer Details" fields={formData.consignee} />
        <FormSection title="Goods Description" fields={formData.goods} />
        <FormSection title="Transport Details" fields={formData.transport} />
      </div>

      <div className={styles.actions}>
        <button className={styles.btnSecondary} onClick={() => goTo('results')}>← Back to Results</button>
        <button className={styles.btnSecondary} onClick={() => alert('Declaration downloaded as PDF.')}>Download PDF</button>
        <button className={styles.btnPrimary} onClick={() => goTo('success')}>Submit Declaration</button>
      </div>
    </div>
  )
}
