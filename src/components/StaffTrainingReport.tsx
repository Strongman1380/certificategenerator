import { forwardRef } from 'react'

interface StaffTrainingReportProps {
  employeeName?: string
  trainingDate?: string
  referenceNumber?: string
  trainingHours?: string
  trainingSponsor?: string
  trainingSite?: string
  trainingTopic?: string
  contentItems?: string[]
}

export const StaffTrainingReport = forwardRef<HTMLDivElement, StaffTrainingReportProps>(
  ({
    employeeName = '',
    trainingDate = '',
    referenceNumber = '',
    trainingHours = '',
    trainingSponsor = '',
    trainingSite = '',
    trainingTopic = '',
    contentItems = ['', '', '', '', '', '', '', ''],
  }, ref) => {
    const formattedDate = trainingDate
      ? new Date(trainingDate + 'T00:00:00').toLocaleDateString('en-US', {
          month: '2-digit',
          day: '2-digit',
          year: '2-digit'
        })
      : ''

    // Ensure we always show 8 bullet lines
    const items = [...contentItems]
    while (items.length < 8) items.push('')

    return (
      <div ref={ref} className="training-report-wrapper">
        <div className="training-report-container">
          {/* Header row */}
          <div style={{
            display: 'flex',
            alignItems: 'flex-start',
            marginBottom: '0.125rem',
            borderBottom: '1px solid #000',
            paddingBottom: '0.25rem',
          }}>
            <div style={{ width: '20px' }} />
            <div style={{ flex: 1, textAlign: 'center' }}>
              <div style={{
                fontFamily: "'Times New Roman', Times, serif",
                fontSize: '12pt',
                fontWeight: 'bold',
                letterSpacing: '0.05em',
              }}>
                EPWORTH VILLAGE, INC.
              </div>
            </div>
            <div style={{
              fontFamily: "'Times New Roman', Times, serif",
              fontSize: '10pt',
              fontWeight: 'bold',
            }}>
              2.023
            </div>
          </div>

          {/* Subtitle */}
          <div style={{
            textAlign: 'center',
            fontFamily: "'Times New Roman', Times, serif",
            fontSize: '10pt',
            fontWeight: 'bold',
            textDecoration: 'underline',
            marginBottom: '1rem',
            marginTop: '0.25rem',
          }}>
            STAFF TRAINING REPORT
          </div>

          {/* Instructions */}
          <div style={{
            fontFamily: "'Times New Roman', Times, serif",
            fontSize: '7.5pt',
            lineHeight: 1.4,
            marginBottom: '1.25rem',
          }}>
            <span style={{ fontStyle: 'italic' }}>Instructions:</span> Complete this Staff Training Report immediately following the training. Forward it to your
            immediate supervisor for review, and signature. It will then be forwarded to the Training Coordinator and
            be made a permanent part of your personnel/training file.
          </div>

          {/* Form Fields */}
          <div style={{
            fontFamily: "'Times New Roman', Times, serif",
            fontSize: '9pt',
          }}>
            {/* Row 1: Employee Name + Dates of Training */}
            <div style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: '1.5rem',
              marginBottom: '0.75rem',
            }}>
              <div style={{ display: 'flex', alignItems: 'baseline', flex: 1 }}>
                <span style={{ whiteSpace: 'nowrap' }}>Employee Name:</span>
                <span style={{
                  flex: 1,
                  borderBottom: '1px solid #000',
                  minHeight: '1rem',
                  marginLeft: '0.25rem',
                  paddingLeft: '0.25rem',
                  fontSize: '9pt',
                }}>
                  {employeeName}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline' }}>
                <span style={{ whiteSpace: 'nowrap' }}>Dates of Training:</span>
                <span style={{
                  borderBottom: '1px solid #000',
                  minWidth: '8rem',
                  minHeight: '1rem',
                  marginLeft: '0.25rem',
                  paddingLeft: '0.25rem',
                  fontSize: '9pt',
                }}>
                  {formattedDate}
                </span>
              </div>
            </div>

            {/* Row 2: Reference Number + Total Training Hours */}
            <div style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: '1.5rem',
              marginBottom: '0.75rem',
            }}>
              <div style={{ display: 'flex', alignItems: 'baseline' }}>
                <span style={{ whiteSpace: 'nowrap' }}>Reference Number:</span>
                <span style={{
                  borderBottom: '1px solid #000',
                  minWidth: '8rem',
                  minHeight: '1rem',
                  marginLeft: '0.25rem',
                  paddingLeft: '0.25rem',
                  fontSize: '9pt',
                }}>
                  {referenceNumber}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline' }}>
                <span style={{ whiteSpace: 'nowrap' }}>Total Training Hours:</span>
                <span style={{
                  borderBottom: '1px solid #000',
                  minWidth: '5rem',
                  minHeight: '1rem',
                  marginLeft: '0.25rem',
                  paddingLeft: '0.25rem',
                  fontSize: '9pt',
                }}>
                  {trainingHours}
                </span>
              </div>
            </div>

            {/* Row 3: Training Sponsor + Training Site */}
            <div style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: '1.5rem',
              marginBottom: '0.75rem',
            }}>
              <div style={{ display: 'flex', alignItems: 'baseline', flex: 1 }}>
                <span style={{ whiteSpace: 'nowrap' }}>Training Sponsor:</span>
                <span style={{
                  flex: 1,
                  borderBottom: '1px solid #000',
                  minHeight: '1rem',
                  marginLeft: '0.25rem',
                  paddingLeft: '0.25rem',
                  fontSize: '9pt',
                }}>
                  {trainingSponsor}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline' }}>
                <span style={{ whiteSpace: 'nowrap' }}>Training Site:</span>
                <span style={{
                  borderBottom: '1px solid #000',
                  minWidth: '8rem',
                  minHeight: '1rem',
                  marginLeft: '0.25rem',
                  paddingLeft: '0.25rem',
                  fontSize: '9pt',
                }}>
                  {trainingSite}
                </span>
              </div>
            </div>

            {/* Row 4: Training Topic/Propose */}
            <div style={{
              display: 'flex',
              alignItems: 'baseline',
              marginBottom: '1rem',
            }}>
              <span style={{ whiteSpace: 'nowrap' }}>Training Topic/Propose:</span>
              <span style={{
                flex: 1,
                borderBottom: '1px solid #000',
                minHeight: '1rem',
                marginLeft: '0.25rem',
                paddingLeft: '0.25rem',
                fontSize: '9pt',
              }}>
                {trainingTopic}
              </span>
            </div>
          </div>

          {/* Divider */}
          <div style={{ borderTop: '1px solid #000', marginBottom: '0.75rem' }} />

          {/* Content of this training */}
          <div style={{
            fontFamily: "'Times New Roman', Times, serif",
            marginBottom: '1.5rem',
          }}>
            <div style={{
              fontSize: '9pt',
              fontWeight: 'bold',
              marginBottom: '0.75rem',
            }}>
              Content of this training:
            </div>
            <div style={{ paddingLeft: '1.5rem' }}>
              {items.map((item, index) => (
                <div key={index} style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.5rem',
                  marginBottom: '0.75rem',
                }}>
                  <span style={{ fontSize: '10pt', lineHeight: 1 }}>&#8226;</span>
                  <span style={{
                    flex: 1,
                    borderBottom: '1px solid #000',
                    minHeight: '1rem',
                    fontSize: '9pt',
                    paddingLeft: '0.25rem',
                  }}>
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Attestation */}
          <div style={{
            fontFamily: "'Times New Roman', Times, serif",
            fontSize: '9pt',
            fontStyle: 'italic',
            fontWeight: 'bold',
            marginBottom: '1.5rem',
          }}>
            *By signing this document I attest that I have been given and understand the above cited
            training material.
          </div>

          {/* Signature Section */}
          <div style={{
            fontFamily: "'Times New Roman', Times, serif",
            fontSize: '9pt',
            display: 'flex',
            gap: '3rem',
          }}>
            {/* Left column - Employee */}
            <div style={{ flex: 1 }}>
              <div style={{
                borderBottom: '1px solid #000',
                minHeight: '1.75rem',
                marginBottom: '0.25rem',
              }} />
              <div style={{ fontSize: '8pt', marginBottom: '1.25rem' }}>Employee Signature</div>

              <div style={{
                borderBottom: '1px solid #000',
                minHeight: '1.25rem',
                marginBottom: '0.25rem',
              }} />
              <div style={{ fontSize: '8pt', marginBottom: '1.25rem' }}>Title</div>

              <div style={{
                borderBottom: '1px solid #000',
                minHeight: '1.25rem',
                marginBottom: '0.25rem',
              }} />
              <div style={{ fontSize: '8pt' }}>Date</div>
            </div>

            {/* Right column - Trainer */}
            <div style={{ flex: 1 }}>
              <div style={{
                borderBottom: '1px solid #000',
                minHeight: '1.75rem',
                marginBottom: '0.25rem',
              }} />
              <div style={{ fontSize: '8pt', marginBottom: '1.25rem' }}>Trainer Signature</div>

              <div style={{
                borderBottom: '1px solid #000',
                minHeight: '1.25rem',
                marginBottom: '0.25rem',
              }} />
              <div style={{ fontSize: '8pt', marginBottom: '1.25rem' }}>Title</div>

              <div style={{
                borderBottom: '1px solid #000',
                minHeight: '1.25rem',
                marginBottom: '0.25rem',
              }} />
              <div style={{ fontSize: '8pt' }}>Date</div>
            </div>
          </div>

          {/* Footer */}
          <div style={{
            fontFamily: "'Times New Roman', Times, serif",
            fontSize: '8pt',
            marginTop: '1.5rem',
          }}>
            2.023 Staff Training Report
          </div>
        </div>
      </div>
    )
  }
)

StaffTrainingReport.displayName = 'StaffTrainingReport'
