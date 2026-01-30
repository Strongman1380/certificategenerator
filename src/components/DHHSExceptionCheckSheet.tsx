import { forwardRef } from 'react'

interface DHHSExceptionCheckSheetProps {
  contractorName?: string
  dateSubmitted?: string
  individualName?: string
  previousNames?: string
  dateOfBirth?: string
  serviceAreas?: {
    esa?: boolean
    sesa?: boolean
    nsa?: boolean
    csa?: boolean
    wsa?: boolean
  }
  hasCriminalHistory?: boolean
  doesNotMeetEducation?: boolean
  services?: {
    intensiveFamilyPreservation?: boolean
    intensiveFamilyReunification?: boolean
    familySupportServices?: boolean
    parentingTimeSupervised?: boolean
    agencySupportedFosterCare?: boolean
    agencySupportedRespiteCare?: boolean
    transitionalLiving?: boolean
    reportingCenter?: boolean
    drugTesting?: boolean
    groupHome?: boolean
    emergencyShelterCare?: boolean
    inHomeSafety?: boolean
    soberlinkBreathalyzer?: boolean
    boysTownInHome?: boolean
    restoringHope?: boolean
  }
  contractorSignatureImage?: string
}

type ServiceAreaKey = keyof NonNullable<DHHSExceptionCheckSheetProps['serviceAreas']>
type ServiceKey = keyof NonNullable<DHHSExceptionCheckSheetProps['services']>

const SERVICE_AREA_OPTIONS: Array<{ key: ServiceAreaKey; label: string }> = [
  { key: 'esa', label: 'ESA' },
  { key: 'sesa', label: 'SESA' },
  { key: 'nsa', label: 'NSA' },
  { key: 'csa', label: 'CSA' },
  { key: 'wsa', label: 'WSA' }
]

const SERVICE_COLUMNS: Array<Array<{ key: ServiceKey; label: string }>> = [
  [
    { key: 'intensiveFamilyPreservation', label: 'Intensive Family Preservation' },
    { key: 'intensiveFamilyReunification', label: 'Intensive Family Reunification' },
    { key: 'familySupportServices', label: 'Family Support Services' },
    { key: 'parentingTimeSupervised', label: 'Parenting Time/Supervised Visitation' },
    { key: 'agencySupportedFosterCare', label: 'Agency Supported Foster Care' }
  ],
  [
    { key: 'agencySupportedRespiteCare', label: 'Agency Supported Respite Care' },
    { key: 'transitionalLiving', label: 'Transitional Living' },
    { key: 'reportingCenter', label: 'Reporting Center' },
    { key: 'drugTesting', label: 'Drug Testing' },
    { key: 'groupHome', label: 'Group Home' }
  ],
  [
    { key: 'emergencyShelterCare', label: 'Emergency Shelter Care' },
    { key: 'inHomeSafety', label: 'In Home Safety' },
    { key: 'soberlinkBreathalyzer', label: 'Soberlink Breathalyzer Alcohol Monitoring' },
    { key: 'boysTownInHome', label: 'Boys Town In Home Family Services' },
    { key: 'restoringHope', label: 'Restoring HOPE Cultural Ambassador' }
  ]
]

function formatDateAsMonthDayYear(dateString: string): string {
  if (!dateString) return ''
  const candidates = [dateString, `${dateString}T00:00:00`]

  for (const candidate of candidates) {
    const date = new Date(candidate)
    if (!Number.isNaN(date.getTime())) {
      return date.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
      })
    }
  }

  return dateString
}

export const DHHSExceptionCheckSheet = forwardRef<HTMLDivElement, DHHSExceptionCheckSheetProps>(
  ({
    contractorName = '',
    dateSubmitted = '',
    individualName = '',
    previousNames = '',
    dateOfBirth = '',
    serviceAreas = {},
    hasCriminalHistory = false,
    doesNotMeetEducation = false,
    services = {},
    contractorSignatureImage = ''
  }, ref) => {
    const formattedDateSubmitted = formatDateAsMonthDayYear(dateSubmitted)
    return (
      <div ref={ref} className="dhhs-form-wrapper">
        <div className="dhhs-form-container">
          {/* Header */}
          <div className="dhhs-header">
            <h1 className="dhhs-title">Nebraska Department of Health and Human Services – Division of Children and Family Services</h1>
            <h2 className="dhhs-subtitle">Contractor Notification to DHHS: (Check all that apply)</h2>
          </div>

          {/* Main Checkboxes */}
          <div className="dhhs-main-checkboxes">
            <label className="dhhs-checkbox-label">
              <span className="dhhs-checkbox">{hasCriminalHistory ? '☑' : '☐'}</span>
              <span><strong>Individual has a Criminal History Record;</strong></span>
            </label>
            <label className="dhhs-checkbox-label">
              <span className="dhhs-checkbox">{doesNotMeetEducation ? '☑' : '☐'}</span>
              <span><strong>Individual does not meet the minimum Educational Requirement</strong></span>
            </label>
          </div>

          {/* Instructions */}
          <div className="dhhs-instructions">
            <p>
              This completed form shall be submitted, and serve as notification, to DHHS-CFS by the Contractor when a criminal history background check of an employee, intern, volunteer, 
              interpreter, or subcontractor result in a record of conviction(s) being identified; or, when an employee of the Contractor does not meet the educational requirements for the position. 
              Completion of background checks is required on all current and newly hired employees, and on all interns, volunteers, interpreters, and employees of subcontractors that may have 
              direct contact with children and their families during the course of providing services identified in the Child Welfare Services Contract and/or Subward.
            </p>
          </div>

          {/* Form Fields */}
          <div className="dhhs-form-fields">
            <div className="dhhs-field-row">
              <div className="dhhs-field flex-2">
                <span className="dhhs-field-label">Name of Contractor or Subrecipient:</span>
                <span className="dhhs-field-value">{contractorName}</span>
              </div>
              <div className="dhhs-field flex-1">
                <span className="dhhs-field-label">Date Submitted to DHHS-CFS:</span>
                <span className="dhhs-field-value">{formattedDateSubmitted}</span>
              </div>
            </div>
            <div className="dhhs-field-row">
              <div className="dhhs-field flex-2">
                <span className="dhhs-field-label">Full Name of Individual (First, Middle, Last):</span>
                <span className="dhhs-field-value">{individualName}</span>
              </div>
              <div className="dhhs-field flex-1">
                <span className="dhhs-field-label">Previous names used:</span>
                <span className="dhhs-field-value">{previousNames}</span>
              </div>
            </div>
            <div className="dhhs-field-row">
              <div className="dhhs-field">
                <span className="dhhs-field-label">Date of Birth:</span>
                <span className="dhhs-field-value">{dateOfBirth}</span>
              </div>
            </div>
          </div>

          {/* Service Areas */}
          <div className="dhhs-service-areas">
            <span className="dhhs-field-label">The above individual will be providing services in the following Service Area(s):</span>
            {SERVICE_AREA_OPTIONS.map(({ key, label }) => (
              <span key={key} className="dhhs-checkbox-inline">
                <span className="dhhs-checkbox">{serviceAreas[key] ? '☑' : '☐'}</span> {label}
              </span>
            ))}
          </div>

          {/* Services Section */}
          <div className="dhhs-services-section">
            <p className="dhhs-services-header">
              <strong>The above-named individual will be providing the following Service(s) involving direct contact with child(ren) and/or family members 
              of the child(ren) during the delivery of the service(s): (Check all that apply)</strong>
            </p>
            <div className="dhhs-services-grid">
              {SERVICE_COLUMNS.map((column, columnIndex) => (
                <div key={columnIndex} className="dhhs-services-column">
                  {column.map(({ key, label }) => (
                    <label key={key} className="dhhs-checkbox-label-sm">
                      <span className="dhhs-checkbox">{services[key] ? '☑' : '☐'}</span>
                      {label}
                    </label>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Criminal History Section */}
          <div className="dhhs-section dhhs-highlight-yellow">
            <p>
              <strong><u>If individual has a criminal history record of convictions (other than minor traffic violations involving speed limits, traffic signals, or reckless driving):</u></strong><br />
              Please give a brief description of the Record of Arrest and Prosecution (RAP Sheet) that includes convictions; <u>and</u> a statement from the Contractor that explains 
              why the Contractor believes the above-named individual does not pose a safety threat to children or families.
            </p>
          </div>

          {/* Convictions Section */}
          <div className="dhhs-section">
            <p>
              <strong><u>For all convictions that have occurred within the last five (5) years</u></strong>, please attach a written statement of explanation and resolution, or other supporting 
              documentation from the individual. DHHS reserves the right to request information or explanation on any convictions.
            </p>
          </div>

          {/* Educational Section */}
          <div className="dhhs-section">
            <p>
              <strong><u>If individual does not meet the minimum educational requirement:</u></strong><br />
              Please attach documents that verify the current educational credentials of the individual, such as degrees, college credits, diplomas, or GED; a resume or job 
              history of the individual that verifies at least two years of job related or lived experience; <u>and</u> a statement from the Contractor that explains why the Contractor 
              believes the individual meets the equivalent of the minimum educational requirement.
            </p>
          </div>

          {/* Registry Notice */}
          <div className="dhhs-section dhhs-registry-notice">
            <p>
              I understand that when a background check results in a record being identified on a Sex Offender Registry, Child Abuse and Neglect Central Registry, an Adult 
              Abuse and Neglect Central Registry, or any other such registry, the above individual will not be allowed to have direct contact with any child(ren) and/or families 
              referred for services by the Department of Health and Human Services.
            </p>
          </div>

          {/* Contractor Representative Signature */}
          <div className="dhhs-signature-block">
            <div className="dhhs-sig-row">
              <div className="dhhs-sig-line-area">
                <span className="dhhs-x">X</span>
                <div className="dhhs-underline" style={{ position: 'relative' }}>
                  {contractorSignatureImage && (
                    <img
                      src={contractorSignatureImage}
                      alt="Contractor Representative Signature"
                      style={{
                        position: 'absolute',
                        bottom: '0',
                        left: '0.5rem',
                        height: '2rem',
                        maxWidth: '80%',
                        objectFit: 'contain'
                      }}
                    />
                  )}
                </div>
              </div>
              <div className="dhhs-sig-date-area">
                <div className="dhhs-underline" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
                  {contractorSignatureImage && (
                    <span style={{ fontSize: '0.55rem', paddingBottom: '0.0625rem' }}>{formattedDateSubmitted}</span>
                  )}
                </div>
                <span className="dhhs-date-label">Date</span>
              </div>
            </div>
            <div className="dhhs-sig-title" style={{ marginLeft: '0.875rem' }}>Contractor Representative</div>
            
            <div className="dhhs-gray-box">
              <p className="dhhs-gray-box-text">Notification of the criminal history record of conviction(s) on the above individual has been received and reviewed.</p>
              <div className="dhhs-gray-box-checkbox">
                <span className="dhhs-checkbox">☐</span>
                <span>I recommend DHHS-CFS <strong>prohibit</strong> the above individual from having contact with children or families referred by DHHS-CFS.</span>
              </div>
              <div className="dhhs-gray-box-checkbox">
                <span className="dhhs-checkbox">☐</span>
                <span>I recommend DHHS-CFS <strong>permit</strong> the above individual to have contact with children or families referred by DHHS-CFS.</span>
              </div>
              <div className="dhhs-gray-box-checkbox">
                <span className="dhhs-checkbox">☐</span>
                <span>I recommend the Educational Equivalency request be <strong>approved</strong>.</span>
                <span className="dhhs-checkbox" style={{ marginLeft: '0.5rem' }}>☐</span>
                <span>I recommend the Educational Equivalency request is <strong>not approved</strong>.</span>
              </div>
            </div>
          </div>

          {/* Contract Liaison Signature */}
          <div className="dhhs-signature-block">
            <div className="dhhs-sig-row">
              <div className="dhhs-sig-line-area">
                <span className="dhhs-x">X</span>
                <div className="dhhs-underline"></div>
              </div>
              <div className="dhhs-sig-date-area">
                <div className="dhhs-underline"></div>
                <span className="dhhs-date-label">Date</span>
              </div>
            </div>
            <div className="dhhs-sig-title" style={{ marginLeft: '0.875rem' }}>Contract Liaison</div>
            
            <div className="dhhs-gray-box">
              <p className="dhhs-gray-box-text">Notification of the criminal history record of conviction(s) on the above individual has been received and reviewed.</p>
              <p className="dhhs-yellow-highlight">
                <strong>Administrative approval is required for any request with a felony record or a record with conviction that is high profile in nature.</strong>
              </p>
              <div className="dhhs-gray-box-checkbox">
                <span className="dhhs-checkbox">☐</span>
                <span><strong>DHHS-CFS prohibits</strong> the above individual from having contact with children or families referred by DHHS-CFS.</span>
              </div>
              <div className="dhhs-gray-box-checkbox">
                <span className="dhhs-checkbox">☐</span>
                <span><strong>DHHS-CFS permits</strong> the above individual to have contact with children or families referred by DHHS-CFS.</span>
              </div>
            </div>
          </div>

          {/* Administrator Signature */}
          <div className="dhhs-signature-block">
            <div className="dhhs-sig-row">
              <div className="dhhs-sig-line-area">
                <span className="dhhs-x">X</span>
                <div className="dhhs-underline"></div>
              </div>
              <div className="dhhs-sig-date-area">
                <div className="dhhs-underline"></div>
                <span className="dhhs-date-label">Date</span>
              </div>
            </div>
            <div className="dhhs-sig-title" style={{ marginLeft: '0.875rem' }}>Administrator</div>
          </div>

          {/* Footer Date */}
          <div className="dhhs-footer">
            {formattedDateSubmitted}
          </div>
        </div>
      </div>
    )
  }
)

DHHSExceptionCheckSheet.displayName = 'DHHSExceptionCheckSheet'
