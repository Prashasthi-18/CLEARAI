import styles from './Navbar.module.css'

const steps = [
  { id: 'upload', label: '01 Upload' },
  { id: 'analyzing', label: '02 Analyze' },
  { id: 'results', label: '03 Results' },
  { id: 'form', label: '04 Declaration' },
]

export default function Navbar({ currentPage }) {
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>
        Clear<span>AI</span>
      </div>
      <div className={styles.steps}>
        {steps.map((step) => (
          <div
            key={step.id}
            className={`${styles.pill} ${currentPage === step.id || (currentPage === 'success' && step.id === 'form') ? styles.active : ''}`}
          >
            {step.label}
          </div>
        ))}
      </div>
    </nav>
  )
}
