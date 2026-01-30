import { forwardRef } from 'react'

interface StaffTrainingReportProps {
  employeeName?: string
  trainingDate?: string
  trainingHours?: string
  trainingSponsor?: string
  trainingSite?: string
  trainingTopic?: string
  contentItems?: string[]
  primaryColor?: string
}

export const StaffTrainingReport = forwardRef<HTMLDivElement, StaffTrainingReportProps>(
  ({ 
    employeeName = '',
    trainingDate = '',
    trainingHours = '',
    trainingSponsor = '',
    trainingSite = 'Epworth Village',
    trainingTopic = '',
    contentItems = ['', '', '', '', '', ''],
    primaryColor = '#0000EE',
  }, ref) => {
    return (
      <div ref={ref} className="training-report-wrapper">
        <div className="training-report-container">
          {/* Header */}
          <div className="training-report-header">
            <div className="text-center flex-1">
              <h1 className="training-report-title">
                EPWORTH VILLAGE, INC.
              </h1>
            </div>
            <div className="training-report-doc-number">
              2.023
            </div>
          </div>

          <h2 className="training-report-subtitle">
            STAFF TRAINING REPORT
          </h2>

          {/* Instructions */}
          <div className="training-report-instructions">
            <p>
              Instructions: Complete this Staff Training Report immediately following the training. Forward it to your 
              immediate supervisor for <span className="underline">review and</span> signature. It will then be forwarded to the Training Coordinator and 
              be made a permanent part of your personnel/training file.
            </p>
          </div>

          {/* Form Fields */}
          <div className="training-report-fields">
            {/* Row 1: Employee Name and Date */}
            <div className="training-report-row">
              <div className="training-report-field flex-1">
                <span className="training-report-label">Employee</span>
                <span className="training-report-label-link" style={{ color: primaryColor }}>Name:</span>
                <span className="training-report-input-line flex-1">{employeeName}</span>
              </div>
              <div className="training-report-field">
                <span className="training-report-label">Date of</span>
                <span className="training-report-label-link" style={{ color: primaryColor }}>Training:</span>
                <span className="training-report-input-line w-40">
                  {trainingDate ? new Date(trainingDate).toLocaleDateString('en-US', {
                    month: '2-digit',
                    day: '2-digit',
                    year: '2-digit'
                  }) : ''}
                </span>
              </div>
            </div>

            {/* Row 2: Hours, Sponsor, Site */}
            <div className="training-report-row">
              <div className="training-report-field">
                <span className="training-report-label">Total Training Hours:</span>
                <span className="training-report-input-line w-12">{trainingHours}</span>
              </div>
              <div className="training-report-field">
                <span className="training-report-label-link" style={{ color: primaryColor }}>Training</span>
                <span className="training-report-label">&nbsp;Sponsor:</span>
                <span className="training-report-input-line w-32">{trainingSponsor}</span>
              </div>
              <div className="training-report-field">
                <span className="training-report-label">Training Site:</span>
                <span className="training-report-site-value" style={{ color: primaryColor }}>{trainingSite}</span>
              </div>
            </div>

            {/* Row 3: Training Topic */}
            <div className="training-report-row">
              <div className="training-report-field flex-1">
                <span className="training-report-label">Training Topic/Purpose:</span>
                <span className="training-report-topic-value">{trainingTopic}</span>
              </div>
            </div>
          </div>

          <div className="training-report-divider" />

          {/* Content Section */}
          <div className="training-report-content-section">
            <h3 className="training-report-content-title">Content of this training:</h3>
            <ul className="training-report-content-list">
              {contentItems.map((item, index) => (
                <li key={index} className="training-report-content-item">
                  <span className="training-report-bullet">•</span>
                  <span className="training-report-content-line">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Attestation */}
          <div className="training-report-attestation">
            <p>
              <em>*By signing this <span className="underline" style={{ color: primaryColor }}>document</span> I attest that I have been given and understand the above cited training material.</em>
            </p>
          </div>

          {/* Signatures Section */}
          <div className="training-report-signatures">
            <div className="training-report-signature-column">
              <div className="training-report-signature-line" />
              <div className="training-report-signature-label">Employee Signature</div>

              <div className="training-report-signature-line mt-8" />
              <div className="training-report-signature-label">Family Life Specialist</div>

              <div className="training-report-signature-line mt-8" />
              <div className="training-report-signature-label">
                {new Date().toLocaleDateString('en-US')}
              </div>
            </div>

            <div className="training-report-signature-column">
              <div className="training-report-signature-line" />
              <div className="training-report-signature-label">Supervisor Signature</div>

              <div className="training-report-signature-line mt-8" />
              <div className="training-report-signature-label">In Home Director</div>

              <div className="training-report-signature-line mt-8" />
              <div className="training-report-signature-label">
                {new Date().toLocaleDateString('en-US')}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="training-report-footer">
            2.023 Staff Training Report
          </div>
        </div>
      </div>
    )
  }
)

StaffTrainingReport.displayName = 'StaffTrainingReport'
