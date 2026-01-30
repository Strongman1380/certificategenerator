import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { User, ClipboardText, FileText } from '@phosphor-icons/react'
import CertificateGenerator from './components/CertificateGenerator'
import TrainingReportGenerator from './components/TrainingReportGenerator'
import DHHSExceptionGenerator from './components/DHHSExceptionGenerator'

type DocumentType = 'certificate' | 'training-report' | 'dhhs-exception'

function App() {
  const [documentType, setDocumentType] = useState<DocumentType>('certificate')

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-8 px-4">
        <div className="no-print">
          <div className="mb-8 text-center">
            <h1
              className="text-4xl md:text-5xl font-bold text-primary mb-2"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              Document Generator
            </h1>
            <p
              className="text-muted-foreground text-lg mb-6"
              style={{ fontFamily: 'var(--font-space)' }}
            >
              Create professional certificates and training reports
            </p>

            <div className="flex justify-center gap-4 mb-6 flex-wrap">
              <Button
                variant={documentType === 'certificate' ? 'default' : 'outline'}
                onClick={() => setDocumentType('certificate')}
                className="gap-2"
              >
                <User weight="duotone" size={20} />
                Certificates
              </Button>
              <Button
                variant={documentType === 'training-report' ? 'default' : 'outline'}
                onClick={() => setDocumentType('training-report')}
                className="gap-2"
              >
                <ClipboardText weight="duotone" size={20} />
                Training Reports
              </Button>
              <Button
                variant={documentType === 'dhhs-exception' ? 'default' : 'outline'}
                onClick={() => setDocumentType('dhhs-exception')}
                className="gap-2"
              >
                <FileText weight="duotone" size={20} />
                DHHS Exception
              </Button>
            </div>
          </div>
        </div>

        {documentType === 'certificate' && <CertificateGenerator />}
        {documentType === 'training-report' && <TrainingReportGenerator />}
        {documentType === 'dhhs-exception' && <DHHSExceptionGenerator />}
      </div>
    </div>
  )
}

export default App
