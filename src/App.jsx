import { useState } from 'react'
import Navbar from './components/Navbar'
import UploadPage from './pages/UploadPage'
import AnalyzingPage from './pages/AnalyzingPage'
import ResultsPage from './pages/ResultsPage'
import FormPage from './pages/FormPage'
import SuccessPage from './pages/SuccessPage'

export default function App() {
  const [currentPage, setCurrentPage] = useState('upload')
  const [uploadedFiles, setUploadedFiles] = useState([])

  const goTo = (page) => setCurrentPage(page)

  return (
    <div>
      <Navbar currentPage={currentPage} />
      {currentPage === 'upload' && (
        <UploadPage
          uploadedFiles={uploadedFiles}
          setUploadedFiles={setUploadedFiles}
          goTo={goTo}
        />
      )}
      {currentPage === 'analyzing' && (
        <AnalyzingPage goTo={goTo} />
      )}
      {currentPage === 'results' && (
        <ResultsPage goTo={goTo} />
      )}
      {currentPage === 'form' && (
        <FormPage goTo={goTo} />
      )}
      {currentPage === 'success' && (
        <SuccessPage goTo={goTo} setUploadedFiles={setUploadedFiles} />
      )}
    </div>
  )
}
