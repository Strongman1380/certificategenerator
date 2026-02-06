import { forwardRef } from 'react'

interface CertificateProps {
  courseName: string
  traineeName: string
  completionDate: string
  trainingHours?: string | number
  directorName?: string
  directorTitle?: string
  organizationName?: string
}

const formatDateAsMonthDayYear = (dateString: string) => {
  if (!dateString) return ''
  const date = new Date(dateString + 'T00:00:00')
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

export const Certificate = forwardRef<HTMLDivElement, CertificateProps>(
  ({
    courseName,
    traineeName,
    completionDate,
    trainingHours,
    directorName = "Brandon Hinrichs",
    directorTitle = "In Home Director",
  }, ref) => {
    const goldColor = '#C4944C'
    const darkBrown = '#3D2B1F'
    const goldText = '#C89A3C'

    return (
      <div ref={ref} className="certificate-wrapper">
        <div className="certificate-container" style={{ position: 'relative' }}>
          {/* Outer border frame */}
          <div style={{
            position: 'absolute',
            inset: 0,
            border: `3px solid ${goldColor}`,
          }} />

          {/* Inner border frame with rounded corners */}
          <div style={{
            position: 'absolute',
            inset: '8px',
            border: `2px solid ${goldColor}`,
            borderRadius: '8px',
          }} />

          {/* Corner decorations - top left */}
          <div style={{
            position: 'absolute', top: '0', left: '0',
            width: '30px', height: '30px',
          }}>
            <div style={{ position: 'absolute', top: '4px', left: '4px', width: '6px', height: '6px', borderRadius: '50%', backgroundColor: goldColor }} />
            <div style={{ position: 'absolute', top: '0', left: '14px', width: '16px', height: '2px', backgroundColor: goldColor }} />
            <div style={{ position: 'absolute', top: '14px', left: '0', width: '2px', height: '16px', backgroundColor: goldColor }} />
          </div>

          {/* Corner decorations - top right */}
          <div style={{
            position: 'absolute', top: '0', right: '0',
            width: '30px', height: '30px',
          }}>
            <div style={{ position: 'absolute', top: '4px', right: '4px', width: '6px', height: '6px', borderRadius: '50%', backgroundColor: goldColor }} />
            <div style={{ position: 'absolute', top: '0', right: '14px', width: '16px', height: '2px', backgroundColor: goldColor }} />
            <div style={{ position: 'absolute', top: '14px', right: '0', width: '2px', height: '16px', backgroundColor: goldColor }} />
          </div>

          {/* Corner decorations - bottom left */}
          <div style={{
            position: 'absolute', bottom: '0', left: '0',
            width: '30px', height: '30px',
          }}>
            <div style={{ position: 'absolute', bottom: '4px', left: '4px', width: '6px', height: '6px', borderRadius: '50%', backgroundColor: goldColor }} />
            <div style={{ position: 'absolute', bottom: '0', left: '14px', width: '16px', height: '2px', backgroundColor: goldColor }} />
            <div style={{ position: 'absolute', bottom: '14px', left: '0', width: '2px', height: '16px', backgroundColor: goldColor }} />
          </div>

          {/* Corner decorations - bottom right */}
          <div style={{
            position: 'absolute', bottom: '0', right: '0',
            width: '30px', height: '30px',
          }}>
            <div style={{ position: 'absolute', bottom: '4px', right: '4px', width: '6px', height: '6px', borderRadius: '50%', backgroundColor: goldColor }} />
            <div style={{ position: 'absolute', bottom: '0', right: '14px', width: '16px', height: '2px', backgroundColor: goldColor }} />
            <div style={{ position: 'absolute', bottom: '14px', right: '0', width: '2px', height: '16px', backgroundColor: goldColor }} />
          </div>

          {/* Dots along left side */}
          <div style={{
            position: 'absolute', left: '16px', top: '15%', bottom: '15%',
            display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            {Array.from({ length: 18 }).map((_, i) => (
              <div key={`left-${i}`} style={{
                width: '4px', height: '4px', borderRadius: '50%', backgroundColor: goldColor,
              }} />
            ))}
          </div>

          {/* Dots along right side */}
          <div style={{
            position: 'absolute', right: '16px', top: '15%', bottom: '15%',
            display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            {Array.from({ length: 18 }).map((_, i) => (
              <div key={`right-${i}`} style={{
                width: '4px', height: '4px', borderRadius: '50%', backgroundColor: goldColor,
              }} />
            ))}
          </div>

          {/* Main content area - vertically centered */}
          <div style={{
            position: 'relative',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem 4rem',
            boxSizing: 'border-box',
          }}>
            {/* Epworth Logo - centered, no background */}
            <div style={{ marginBottom: '0.5rem' }}>
              <img
                src="/epworth-logo.png"
                alt="Epworth Family Resources"
                style={{
                  height: '80px',
                  objectFit: 'contain',
                  mixBlendMode: 'multiply',
                  display: 'block',
                  margin: '0 auto',
                }}
              />
            </div>

            {/* CERTIFICATE text */}
            <div style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: '4rem',
              fontWeight: 700,
              color: goldText,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              lineHeight: 1,
              marginBottom: '0.1rem',
              textAlign: 'center',
            }}>
              CERTIFICATE
            </div>

            {/* Of Completion */}
            <div style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: '2.25rem',
              fontWeight: 700,
              color: darkBrown,
              lineHeight: 1.2,
              marginBottom: '0.75rem',
              textAlign: 'center',
            }}>
              Of Completion
            </div>

            {/* This certificate is awarded to */}
            <div style={{
              fontFamily: "'Crimson Pro', Georgia, serif",
              fontSize: '1.1rem',
              color: '#333',
              marginBottom: '0.4rem',
              textAlign: 'center',
            }}>
              This certificate is awarded to
            </div>

            {/* Name line - normal font, centered */}
            <div style={{
              width: '55%',
              borderBottom: `2px solid ${goldColor}`,
              minHeight: '2rem',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
              paddingBottom: '0.2rem',
              marginBottom: '0.75rem',
            }}>
              <span style={{
                fontFamily: "'Crimson Pro', Georgia, serif",
                fontSize: '1.35rem',
                color: darkBrown,
                fontWeight: 600,
              }}>
                {traineeName || ''}
              </span>
            </div>

            {/* as they completed / For / Date - centered */}
            <div style={{
              width: '100%',
              textAlign: 'center',
              marginBottom: '0.75rem',
            }}>
              <div style={{
                fontFamily: "'Crimson Pro', Georgia, serif",
                fontSize: '1.05rem',
                color: '#333',
                marginBottom: '0.1rem',
              }}>
                as they completed{trainingHours ? ` ${trainingHours} ${Number(trainingHours) === 1 ? 'hour' : 'hours'}` : ''} :
              </div>
              <div style={{
                fontFamily: "'Crimson Pro', Georgia, serif",
                fontSize: '1.05rem',
                color: '#333',
                marginBottom: '0.1rem',
              }}>
                For: <span style={{ fontWeight: 600 }}>{courseName || ''}</span>
              </div>
              {completionDate && (
                <div style={{
                  fontFamily: "'Crimson Pro', Georgia, serif",
                  fontSize: '0.95rem',
                  color: '#555',
                  marginTop: '0.15rem',
                }}>
                  Date: {formatDateAsMonthDayYear(completionDate)}
                </div>
              )}
            </div>

            {/* Signature section - at bottom */}
            <div style={{
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              marginTop: 'auto',
              paddingTop: '1rem',
            }}>
              {/* Director signature */}
              <div style={{ width: '40%' }}>
                <div style={{
                  fontFamily: "'Mrs Saint Delafield', 'Great Vibes', cursive",
                  fontSize: '2.5rem',
                  color: darkBrown,
                  paddingLeft: '0.25rem',
                  lineHeight: 1.1,
                }}>
                  {directorName}
                </div>
                <div style={{
                  borderTop: `2px solid ${goldColor}`,
                  paddingTop: '0.2rem',
                }}>
                  <div style={{
                    fontFamily: "'Crimson Pro', Georgia, serif",
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    color: darkBrown,
                  }}>
                    {directorName}
                  </div>
                  <div style={{
                    fontFamily: "'Crimson Pro', Georgia, serif",
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    color: darkBrown,
                  }}>
                    {directorTitle}
                  </div>
                </div>
              </div>

              {/* Participant signature */}
              <div style={{ width: '35%' }}>
                <div style={{
                  fontFamily: "'Mrs Saint Delafield', 'Great Vibes', cursive",
                  fontSize: '2.5rem',
                  color: darkBrown,
                  paddingLeft: '0.25rem',
                  lineHeight: 1.1,
                  minHeight: '2.75rem',
                }}>
                  {traineeName || ''}
                </div>
                <div style={{
                  borderTop: `2px solid ${goldColor}`,
                  paddingTop: '0.2rem',
                }}>
                  <div style={{
                    fontFamily: "'Crimson Pro', Georgia, serif",
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    color: darkBrown,
                    textAlign: 'center',
                  }}>
                    Participant
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }
)

Certificate.displayName = 'Certificate'
