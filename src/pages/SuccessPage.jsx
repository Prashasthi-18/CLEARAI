import styles from './SuccessPage.module.css'

export default function SuccessPage({ goTo, setUploadedFiles }) {
  const handleReset = () => {
    setUploadedFiles([])
    goTo('upload')
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.icon}>✓</div>
      <h2>Declaration Submitted</h2>
      <p>
        Your customs declaration has been submitted successfully. The customs
        authority will review and respond within 2–4 hours.
      </p>
      <div className={styles.refCode}>REF: CBIC-2025-IMP-00394712</div>
      <button className={styles.btn} onClick={handleReset}>
        Clear New Shipment
      </button>
    </div>
  )
}
