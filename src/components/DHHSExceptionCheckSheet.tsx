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

function formatShortDate(dateString: string): string {
  if (!dateString) return ''
  const date = new Date(dateString + 'T00:00:00')
  if (Number.isNaN(date.getTime())) return dateString
  return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`
}

const base: React.CSSProperties = {
  fontFamily: 'Arial, Helvetica, sans-serif',
  fontSize: '8pt',
  lineHeight: 1.3,
  color: '#000',
}

const Checkbox = ({ checked }: { checked?: boolean }) => (
  <span style={{ fontSize: '10pt', lineHeight: 1, marginRight: '2px' }}>
    {checked ? '\u2611' : '\u2610'}
  </span>
)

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
    const shortDate = formatShortDate(dateSubmitted)
    const shortDob = formatShortDate(dateOfBirth)

    return (
      <div ref={ref} style={{
        ...base,
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        backgroundColor: 'white',
        padding: '0.25in',
        boxSizing: 'border-box',
      }}>
        <div style={{
          width: '100%',
          maxWidth: '8in',
          background: 'white',
        }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '6px' }}>
            <div style={{ fontSize: '10pt', fontWeight: 'bold' }}>
              Nebraska Department of Health and Human Services &ndash; Division of Children and Family Services
            </div>
            <div style={{ fontSize: '9pt', fontWeight: 'bold' }}>
              Contractor Notification to DHHS: (Check all that apply)
            </div>
          </div>

          {/* Main checkboxes */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '1.5rem',
            marginBottom: '6px',
            fontSize: '8.5pt',
          }}>
            <span>
              <Checkbox checked={hasCriminalHistory} />
              <strong> Individual has a Criminal History Record;</strong>
            </span>
            <span>
              <Checkbox checked={doesNotMeetEducation} />
              <strong>Individual does not meet the minimum Educational Requirement</strong>
            </span>
          </div>

          {/* Instructions paragraph */}
          <div style={{
            fontSize: '7pt',
            lineHeight: 1.3,
            marginBottom: '8px',
            borderTop: '1px solid #000',
            paddingTop: '4px',
          }}>
            This completed form shall be submitted, and serve as notification, to DHHS-CFS by the Contractor when a criminal history background check of an employee, intern, volunteer,
            interpreter, or subcontractor result in a record of conviction(s) being identified; or, when an employee of the Contractor does not meet the educational requirements for the position.
            Completion of background checks is required on all current and newly hired employees, and on all interns, volunteers, interpreters, and employees of subcontractors that may have
            direct contact with children and their families during the course of providing services identified in the Child Welfare Services Contract and/or Subaward.
          </div>

          {/* Form fields */}
          <div style={{ marginBottom: '4px' }}>
            {/* Row 1: Contractor + Date */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '3px', alignItems: 'baseline' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', flex: 2 }}>
                <span style={{ fontWeight: 'bold', fontSize: '8pt', whiteSpace: 'nowrap' }}>Name of Contractor or Subrecipient:</span>
                <span style={{ flex: 1, borderBottom: '1px solid #000', minHeight: '12px', marginLeft: '4px', fontSize: '8pt', paddingLeft: '2px' }}>{contractorName}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', flex: 1.5 }}>
                <span style={{ fontWeight: 'bold', fontSize: '8pt', whiteSpace: 'nowrap' }}>Date Submitted to DHHS-CFS:</span>
                <span style={{ flex: 1, borderBottom: '1px solid #000', minHeight: '12px', marginLeft: '4px', fontSize: '8pt', paddingLeft: '2px' }}>{shortDate}</span>
              </div>
            </div>

            {/* Row 2: Individual name + Previous names */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '3px', alignItems: 'baseline' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', flex: 2 }}>
                <span style={{ fontWeight: 'bold', fontSize: '8pt', whiteSpace: 'nowrap' }}>Full Name of Individual (First, Middle, Last):</span>
                <span style={{ flex: 1, borderBottom: '1px solid #000', minHeight: '12px', marginLeft: '4px', fontSize: '8pt', paddingLeft: '2px' }}>{individualName}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', flex: 1 }}>
                <span style={{ fontWeight: 'bold', fontSize: '8pt', whiteSpace: 'nowrap' }}>Previous names used:</span>
                <span style={{ flex: 1, borderBottom: '1px solid #000', minHeight: '12px', marginLeft: '4px', fontSize: '8pt', paddingLeft: '2px' }}>{previousNames}</span>
              </div>
            </div>

            {/* Row 3: Date of Birth */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '3px', alignItems: 'baseline' }}>
              <div style={{ display: 'flex', alignItems: 'baseline' }}>
                <span style={{ fontWeight: 'bold', fontSize: '8pt', whiteSpace: 'nowrap' }}>Date of Birth:</span>
                <span style={{ borderBottom: '1px solid #000', minHeight: '12px', minWidth: '6rem', marginLeft: '4px', fontSize: '8pt', paddingLeft: '2px' }}>{shortDob}</span>
              </div>
            </div>
          </div>

          {/* Service Areas */}
          <div style={{
            display: 'flex',
            alignItems: 'baseline',
            flexWrap: 'wrap',
            gap: '4px',
            marginBottom: '6px',
            fontSize: '8pt',
            fontWeight: 'bold',
          }}>
            <span>The above individual will be providing services in the following Service Area(s):</span>
            {SERVICE_AREA_OPTIONS.map(({ key, label }) => (
              <span key={key} style={{ marginLeft: '6px' }}>
                <Checkbox checked={serviceAreas[key]} /> {label}
              </span>
            ))}
          </div>

          {/* Services section */}
          <div style={{
            marginBottom: '6px',
            borderTop: '1px solid #999',
            paddingTop: '4px',
          }}>
            <div style={{ fontSize: '7.5pt', fontWeight: 'bold', marginBottom: '4px' }}>
              The above-named individual will be providing the following Service(s) involving direct contact with child(ren) and/or family members
              of the child(ren) during the delivery of the service(s): (Check all that apply)
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '2px 8px',
            }}>
              {SERVICE_COLUMNS.map((column, colIdx) => (
                <div key={colIdx}>
                  {column.map(({ key, label }) => (
                    <div key={key} style={{ fontSize: '7pt', marginBottom: '1px', display: 'flex', alignItems: 'flex-start', gap: '2px' }}>
                      <Checkbox checked={services[key]} />
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Criminal History section */}
          <div style={{
            marginBottom: '4px',
            fontSize: '7pt',
            lineHeight: 1.3,
            borderTop: '1px solid #999',
            paddingTop: '4px',
          }}>
            <p style={{ margin: 0 }}>
              <strong><u>If individual has a criminal history record of convictions (other than minor traffic violations involving speed limits, traffic signals, or reckless driving):</u></strong>
              <br />
              Please give a brief description of the Record of Arrest and Prosecution (RAP Sheet) that includes convictions; <u>and</u> a statement from the Contractor that explains
              why the Contractor believes the above-named individual does not pose a safety threat to children or families.
            </p>
          </div>

          {/* Empty space for writing */}
          <div style={{ minHeight: '2.5rem', marginBottom: '4px', borderBottom: '1px solid transparent' }} />

          {/* Convictions section */}
          <div style={{
            marginBottom: '4px',
            fontSize: '7pt',
            lineHeight: 1.3,
            borderTop: '1px solid #999',
            paddingTop: '4px',
          }}>
            <p style={{ margin: 0 }}>
              <strong><u>For all convictions that have occurred within the last five (5) years</u></strong>, please attach a written statement of explanation and resolution, or other supporting
              documentation from the individual. DHHS reserves the right to request information or explanation on any convictions.
            </p>
          </div>

          {/* Educational section */}
          <div style={{
            marginBottom: '4px',
            fontSize: '7pt',
            lineHeight: 1.3,
          }}>
            <p style={{ margin: 0 }}>
              <strong><u>If individual does not meet the minimum educational requirement:</u></strong>
              <br />
              Please attach documents that verify the current educational credentials of the individual, such as degrees, college credits, diplomas, or GED; a resume or job
              history of the individual that verifies at least two years of job related or lived experience; <u>and</u> a statement from the Contractor that explains why the Contractor
              believes the individual meets the equivalent of the minimum educational requirement.
            </p>
          </div>

          {/* Registry notice */}
          <div style={{
            border: '1px solid #000',
            padding: '4px 6px',
            marginBottom: '8px',
            fontSize: '7pt',
            lineHeight: 1.3,
          }}>
            <p style={{ margin: 0 }}>
              I understand that when a background check results in a record being identified on a Sex Offender Registry, Child Abuse and Neglect Central Registry, an Adult
              Abuse and Neglect Central Registry, or any other such registry, the above individual will not be allowed to have direct contact with any child(ren) and/or families
              referred for services by the Department of Health and Human Services.
            </p>
          </div>

          {/* Contractor Representative Signature */}
          <div style={{ marginBottom: '6px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1.5rem', marginBottom: '2px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-end', flex: 3, gap: '3px' }}>
                <span style={{ fontSize: '14pt', fontWeight: 'bold', lineHeight: 1 }}>X</span>
                <div style={{ flex: 1, borderBottom: '1px solid #000', minHeight: '1.5rem', position: 'relative' }}>
                  {contractorSignatureImage && (
                    <img
                      src={contractorSignatureImage}
                      alt="Signature"
                      style={{
                        position: 'absolute',
                        bottom: '0',
                        left: '4px',
                        height: '1.25rem',
                        maxWidth: '80%',
                        objectFit: 'contain',
                      }}
                    />
                  )}
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', flex: 1, gap: '3px' }}>
                <span style={{ fontSize: '8pt', fontWeight: 'bold' }}>Date</span>
                <div style={{ flex: 1, borderBottom: '1px solid #000', minHeight: '1rem', fontSize: '7pt', display: 'flex', alignItems: 'flex-end', paddingLeft: '2px' }}>
                  {contractorSignatureImage && shortDate}
                </div>
              </div>
            </div>
            <div style={{ fontSize: '7.5pt', marginLeft: '14px', marginBottom: '4px' }}>Contractor Representative</div>

            {/* Gray recommendation box */}
            <div style={{
              backgroundColor: '#e8e8e8',
              border: '1px solid #bbb',
              padding: '4px 6px',
              fontSize: '7pt',
              lineHeight: 1.4,
            }}>
              <div style={{ marginBottom: '2px', textAlign: 'center' }}>
                Notification of the criminal history record of conviction(s) on the above individual has been received and reviewed.
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '2px', marginBottom: '1px' }}>
                <Checkbox /> <span>I recommend DHHS-CFS <strong>prohibit</strong> the above individual from having contact with children or families referred by DHHS-CFS.</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '2px', marginBottom: '1px' }}>
                <Checkbox /> <span>I recommend DHHS-CFS <strong>permit</strong> the above individual to have contact with children or families referred by DHHS-CFS.</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '2px', flexWrap: 'wrap' }}>
                <Checkbox /> <span>I recommend the Educational Equivalency request <strong>be approved</strong></span>
                <span style={{ marginLeft: '8px' }}><Checkbox /> I recommend the Educational Equivalency request <strong>is not approved.</strong></span>
              </div>
            </div>
          </div>

          {/* Contract Liaison Signature */}
          <div style={{ marginBottom: '6px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1.5rem', marginBottom: '2px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-end', flex: 3, gap: '3px' }}>
                <span style={{ fontSize: '14pt', fontWeight: 'bold', lineHeight: 1 }}>X</span>
                <div style={{ flex: 1, borderBottom: '1px solid #000', minHeight: '1.5rem' }} />
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', flex: 1, gap: '3px' }}>
                <span style={{ fontSize: '8pt', fontWeight: 'bold' }}>Date</span>
                <div style={{ flex: 1, borderBottom: '1px solid #000', minHeight: '1rem' }} />
              </div>
            </div>
            <div style={{ fontSize: '7.5pt', marginLeft: '14px', marginBottom: '4px' }}>Contract Liaison</div>

            {/* Gray recommendation box */}
            <div style={{
              backgroundColor: '#e8e8e8',
              border: '1px solid #bbb',
              padding: '4px 6px',
              fontSize: '7pt',
              lineHeight: 1.4,
            }}>
              <div style={{ marginBottom: '2px', textAlign: 'center' }}>
                Notification of the criminal history record of conviction(s) on the above individual has been received and reviewed.
              </div>
              <div style={{
                backgroundColor: '#FFFF00',
                padding: '2px 4px',
                marginBottom: '3px',
                textAlign: 'center',
              }}>
                <strong>Administrative approval is required for any request with a felony record or a record with conviction that is high profile in nature.</strong>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '2px', marginBottom: '1px' }}>
                <Checkbox /> <span><strong>DHHS-CFS prohibits</strong> the above individual from having contact with children or families referred by DHHS-CFS.</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '2px' }}>
                <Checkbox /> <span><strong>DHHS-CFS permits</strong> the above individual to have contact with children or families referred by DHHS-CFS.</span>
              </div>
            </div>
          </div>

          {/* Administrator Signature */}
          <div style={{ marginBottom: '6px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1.5rem', marginBottom: '2px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-end', flex: 3, gap: '3px' }}>
                <span style={{ fontSize: '14pt', fontWeight: 'bold', lineHeight: 1 }}>X</span>
                <div style={{ flex: 1, borderBottom: '1px solid #000', minHeight: '1.5rem' }} />
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', flex: 1, gap: '3px' }}>
                <span style={{ fontSize: '8pt', fontWeight: 'bold' }}>Date</span>
                <div style={{ flex: 1, borderBottom: '1px solid #000', minHeight: '1rem' }} />
              </div>
            </div>
            <div style={{ fontSize: '7.5pt', marginLeft: '14px' }}>Administrator</div>
          </div>

          {/* Footer date */}
          <div style={{ fontSize: '7pt', marginTop: '6px' }}>
            {shortDate}
          </div>
        </div>
      </div>
    )
  }
)

DHHSExceptionCheckSheet.displayName = 'DHHSExceptionCheckSheet'
