import { useEffect, useRef, useState } from 'react'
import styles from './UploadPage.module.css'

export default function UploadPage({ uploadedFiles, setUploadedFiles, goTo }) {
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef()

  useEffect(() => {
    if (uploadedFiles.length === 0) {
      setUploadedFiles([
        { name: 'Commercial_Invoice_INV-2024-00847.pdf', size: 184320 },
        { name: 'Bill_of_Lading_MSCSH240934721.pdf', size: 97280 },
      ])
    }
  }, [])

  const handleFiles = (files) => {
    const newFiles = Array.from(files).filter(
      (f) => !uploadedFiles.find((x) => x.name === f.name)
    )
    setUploadedFiles((prev) => [...prev, ...newFiles])
  }

  const removeFile = (index) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const formatSize = (size) => (size / 1024).toFixed(1) + ' KB'

  return (
    <div className={styles.wrap}>
      <div className={styles.hero}>
        <div className={styles.tag}>AI-Powered Customs Clearance</div>
        <h1 className={styles.title}>
          Clear customs in<br /><em>minutes, not days.</em>
        </h1>
        <p className={styles.subtitle}>
          Upload your shipping documents and let ClearAI extract, verify, and
          flag everything — then auto-fill your customs declaration.
        </p>

        <div
          className={`${styles.dropzone} ${dragging ? styles.dragover : ''}`}
          onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => { e.preventDefault(); setDragging(false); handleFiles(e.dataTransfer.files) }}
          onClick={() => inputRef.current.click()}
        >
          <input
            ref={inputRef}
            type="file"
            multiple
            accept=".pdf,.jpg,.jpeg,.png"
            style={{ display: 'none' }}
            onChange={(e) => handleFiles(e.target.files)}
          />
          <div className={styles.dropIcon}>📄</div>
          <h3>Drop your documents here</h3>
          <p>or click to browse from your device</p>
          <div className={styles.fileTypes}>
            {['Commercial Invoice', 'Bill of Lading', 'Packing List', 'Certificate of Origin'].map((t) => (
              <span key={t} className={styles.fileTag}>{t}</span>
            ))}
          </div>
        </div>

        {uploadedFiles.length > 0 && (
          <div className={styles.fileList}>
            {uploadedFiles.map((f, i) => (
              <div key={i} className={styles.fileItem}>
                <div className={styles.fileIcon}>📄</div>
                <div className={styles.fileInfo}>
                  <div className={styles.fileName}>{f.name}</div>
                  <div className={styles.fileSize}>{formatSize(f.size)}</div>
                </div>
                <button className={styles.removeBtn} onClick={() => removeFile(i)}>✕</button>
              </div>
            ))}
          </div>
        )}

        <button
          className={styles.analyzeBtn}
          disabled={uploadedFiles.length === 0}
          onClick={() => goTo('analyzing')}
        >
          Analyze Documents
        </button>
      </div>
    </div>
  )
}
