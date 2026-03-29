import { useEffect, useState } from 'react'
import styles from './AnalyzingPage.module.css'

const STEPS = [
  'OCR Extraction — reading all document fields',
  'LLM Analysis — understanding context and values',
  'Cross-Document Check — comparing fields across files',
  'Compliance Engine — validating against regulations',
  'Risk Scoring — generating verdict and flags',
]

export default function AnalyzingPage({ goTo }) {
  const [progress, setProgress] = useState(0)
  const [currentStep, setCurrentStep] = useState(0)
  const [doneSteps, setDoneSteps] = useState([])

  useEffect(() => {
    let step = 0
    const interval = setInterval(() => {
      if (step < STEPS.length) {
        setDoneSteps((prev) => (step > 0 ? [...prev, step - 1] : prev))
        setCurrentStep(step)
        setProgress(Math.round(((step + 1) / STEPS.length) * 100))
        step++
      } else {
        setDoneSteps([0, 1, 2, 3, 4])
        setProgress(100)
        clearInterval(interval)
        setTimeout(() => goTo('results'), 700)
      }
    }, 900)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className={styles.wrap}>
      <div className={styles.spinner} />
      <h2 className={styles.title}>Analyzing your documents</h2>
      <p className={styles.sub}>
        Our AI is reading, cross-referencing, and checking compliance across all uploaded files.
      </p>
      <div className={styles.progressTrack}>
        <div className={styles.progressBar} style={{ width: `${progress}%` }} />
      </div>
      <div className={styles.progressLabel}>{progress}% complete</div>

      <div className={styles.stepsList}>
        {STEPS.map((label, i) => (
          <div
            key={i}
            className={`${styles.stepItem} ${doneSteps.includes(i) ? styles.done : ''} ${currentStep === i && !doneSteps.includes(i) ? styles.active : ''}`}
          >
            <div className={styles.dot}>
              {doneSteps.includes(i) ? '✓' : i + 1}
            </div>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
