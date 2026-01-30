import { forwardRef } from 'react'

interface CertificateProps {
  courseName: string
  traineeName: string
  completionDate: string
  trainingHours?: string | number
  directorName?: string
  directorTitle?: string
  organizationName?: string
  template?: 'classic' | 'modern' | 'elegant' | 'minimal'
  primaryColor?: string
  secondaryColor?: string
  accentColor?: string
  fontStyle?: 'playfair' | 'crimson' | 'serif' | 'sans'
  borderStyle?: 'double' | 'single' | 'ornate' | 'none'
}

type FontStyleType = 'playfair' | 'crimson' | 'serif' | 'sans'
const getFontFamily = (fontStyle: FontStyleType | undefined) => {
  switch (fontStyle) {
    case 'playfair': return 'var(--font-playfair)'
    case 'crimson': return 'var(--font-crimson)'
    case 'serif': return 'Georgia, serif'
    case 'sans': return 'var(--font-space)'
    default: return 'var(--font-playfair)'
  }
}

const formatDateAsMonthDayYear = (dateString: string) => {
  if (!dateString) return ''
  const date = new Date(dateString + 'T00:00:00')
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

const LogoSVG = () => (
  <svg width="140" height="100" viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M100 75 C100 75, 60 45, 55 30 C50 15, 65 5, 80 15 C90 22, 100 35, 100 35" stroke="#1E5A8A" strokeWidth="5" strokeLinecap="round" fill="none" />
    <path d="M100 75 C100 75, 140 45, 145 30 C150 15, 135 5, 120 15 C110 22, 100 35, 100 35" stroke="#E8965A" strokeWidth="5" strokeLinecap="round" fill="none" />
    <text x="100" y="110" textAnchor="middle" fontFamily="Georgia, serif" fontSize="32" fontWeight="bold" fill="#1E3A5F">Epworth</text>
    <text x="100" y="128" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="12" letterSpacing="3" fill="#1E3A5F">FAMILY RESOURCES</text>
  </svg>
)

export const Certificate = forwardRef<HTMLDivElement, CertificateProps>(
  ({ 
    courseName, 
    traineeName, 
    completionDate, 
    trainingHours,
    directorName = "Brandon Hinrichs", 
    directorTitle = "In-Home Director",
    organizationName = "Epworth Family Resources",
    template = "classic",
    primaryColor = "#1E3A5F",
    secondaryColor = "#E8965A",
    accentColor = "#C47F5C",
    fontStyle = "playfair",
    borderStyle = "double"
  }, ref) => {
    const fontFamily = getFontFamily(fontStyle)
    
    const getBorderElement = () => {
      switch (borderStyle) {
        case 'single':
          return <div className="absolute inset-0 border-[6px]" style={{ borderColor: primaryColor }} />
        case 'ornate':
          return (
            <>
              <div className="absolute inset-0 border-[8px]" style={{ borderColor: primaryColor }} />
              <div className="absolute top-2 left-2 w-16 h-16 border-t-4 border-l-4 rounded-tl-3xl" style={{ borderColor: accentColor }} />
              <div className="absolute top-2 right-2 w-16 h-16 border-t-4 border-r-4 rounded-tr-3xl" style={{ borderColor: accentColor }} />
              <div className="absolute bottom-2 left-2 w-16 h-16 border-b-4 border-l-4 rounded-bl-3xl" style={{ borderColor: accentColor }} />
              <div className="absolute bottom-2 right-2 w-16 h-16 border-b-4 border-r-4 rounded-br-3xl" style={{ borderColor: accentColor }} />
            </>
          )
        case 'none':
          return null
        case 'double':
        default:
          return (
            <>
              <div className="absolute inset-0 border-[8px] shadow-2xl" style={{ borderColor: primaryColor }} />
              <div className="absolute inset-[8px] border-[3px]" style={{ borderColor: secondaryColor }} />
              <div className="absolute inset-[14px] border opacity-40" style={{ borderColor: primaryColor }} />
            </>
          )
      }
    }

    return (
      <div ref={ref} className="certificate-wrapper">
        <div className="certificate-container">
          {getBorderElement()}

          {template === 'classic' && (
            <>
              <div className="absolute top-4 left-1/2 -translate-x-1/2">
                <LogoSVG />
              </div>
              <div className="certificate-content">
                <div className="flex-1 flex flex-col items-center justify-center text-center w-full">
                  <div className="mb-6">
                    <h1 className="certificate-title" style={{ fontFamily, color: primaryColor }}>Certificate</h1>
                    <div className="certificate-subtitle" style={{ fontFamily: 'var(--font-crimson)', color: secondaryColor }}>of Completion</div>
                  </div>
                  <div className="w-full max-w-lg">
                    <p className="certificate-text-sm" style={{ fontFamily: 'var(--font-crimson)', color: primaryColor }}>This certifies that</p>
                    <div className="my-4">
                      <div className="certificate-name" style={{ fontFamily: 'var(--font-signature)', fontWeight: 600, color: primaryColor }}>{traineeName || "Trainee Name"}</div>
                      <div className="h-0.5 w-3/4 mx-auto opacity-30" style={{ backgroundColor: primaryColor }} />
                    </div>
                    <p className="certificate-text-sm mb-4" style={{ fontFamily: 'var(--font-crimson)', color: primaryColor }}>has successfully completed the training program</p>
                    {trainingHours && (
                      <div className="text-lg mb-2" style={{ fontFamily: 'var(--font-crimson)', color: primaryColor }}>
                        {trainingHours} {Number(trainingHours) === 1 ? 'Hour' : 'Hours'}
                      </div>
                    )}
                    <h2 className="certificate-course-title" style={{ fontFamily, color: primaryColor }}>{courseName || "Course Name"}</h2>
                    <div className="certificate-text-sm" style={{ fontFamily: 'var(--font-crimson)', color: primaryColor }}>
                      <span className="opacity-70">Completed on</span> <span className="font-semibold">{formatDateAsMonthDayYear(completionDate)}</span>
                    </div>
                  </div>
                </div>
                <div className="flex justify-center gap-16 mt-6 mb-4">
                  <div className="text-center w-56">
                    <div className="certificate-signature-name" style={{ fontFamily: 'var(--font-signature)', fontWeight: 600, color: primaryColor }}>{directorName}</div>
                    <div className="h-0.5 w-full opacity-50 my-1" style={{ backgroundColor: primaryColor }} />
                    <div className="text-xs tracking-wide opacity-70" style={{ fontFamily: 'var(--font-space)', color: primaryColor }}>{directorTitle}</div>
                  </div>
                  <div className="text-center w-56">
                    <div className="certificate-signature-name" style={{ fontFamily: 'var(--font-signature)', fontWeight: 600, color: primaryColor }}>{traineeName || "Trainee Name"}</div>
                    <div className="h-0.5 w-full opacity-50 my-1" style={{ backgroundColor: primaryColor }} />
                    <div className="text-xs tracking-wide opacity-70" style={{ fontFamily: 'var(--font-space)', color: primaryColor }}>Participant</div>
                  </div>
                </div>
              </div>
            </>
          )}

          {template === 'modern' && (
            <>
              <div className="absolute top-6 left-6 right-6 h-1" style={{ backgroundColor: primaryColor }} />
              <div className="absolute bottom-6 left-6 right-6 h-1" style={{ backgroundColor: primaryColor }} />
              <div className="certificate-content" style={{ paddingTop: '5rem' }}>
                <div className="flex-1 flex flex-col items-center justify-center text-center w-full">
                  <div className="mb-8">
                    <h1 style={{ fontFamily, fontSize: '2.5rem', fontWeight: 'bold', color: primaryColor, letterSpacing: '0.1em' }}>CERTIFICATE</h1>
                    <div style={{ fontFamily: 'var(--font-crimson)', fontSize: '1.25rem', color: secondaryColor, marginTop: '0.5rem' }}>OF COMPLETION</div>
                  </div>
                  <div className="w-full max-w-xl">
                    <p style={{ fontFamily, fontSize: '1rem', color: primaryColor, marginBottom: '1.5rem' }}>This is to certify that</p>
                    <div className="my-6">
                      <div style={{ fontFamily: 'var(--font-signature)', fontSize: '2.5rem', color: primaryColor }}>{traineeName || "Trainee Name"}</div>
                      <div className="h-0.5 w-2/3 mx-auto" style={{ backgroundColor: primaryColor }} />
                    </div>
                    <p style={{ fontFamily, fontSize: '1rem', color: primaryColor, marginBottom: '1.5rem' }}>has successfully completed</p>
                    <h2 style={{ fontFamily, fontSize: '1.75rem', fontWeight: '600', color: primaryColor, marginBottom: '0.5rem' }}>{courseName || "Course Name"}</h2>
                    {trainingHours && (
                      <div style={{ fontFamily, fontSize: '1.2rem', color: primaryColor, marginBottom: '1rem' }}>
                        ({trainingHours} {Number(trainingHours) === 1 ? 'Hour' : 'Hours'})
                      </div>
                    )}
                    <div style={{ fontFamily: 'var(--font-space)', fontSize: '0.9rem', color: primaryColor }}>Date: <span className="font-semibold">{formatDateAsMonthDayYear(completionDate)}</span></div>
                  </div>
                </div>
                <div className="flex justify-around mt-8 mb-2 w-full max-w-lg mx-auto">
                  <div className="text-center">
                    <div style={{ fontFamily: 'var(--font-signature)', fontSize: '1.5rem', color: primaryColor }}>{directorName}</div>
                    <div className="h-px w-32 mx-auto my-1" style={{ backgroundColor: primaryColor }} />
                    <div style={{ fontFamily: 'var(--font-space)', fontSize: '0.7rem', color: primaryColor, letterSpacing: '0.1em' }}>{directorTitle}</div>
                  </div>
                </div>
              </div>
            </>
          )}

          {template === 'elegant' && (
            <>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="w-24 h-24 rounded-full flex items-center justify-center" style={{ backgroundColor: primaryColor }}>
                  <LogoSVG />
                </div>
              </div>
              <div className="certificate-content">
                <div className="flex-1 flex flex-col items-center justify-center text-center w-full">
                  <div className="mb-8">
                    <div style={{ fontFamily: 'var(--font-space)', fontSize: '0.8rem', letterSpacing: '0.3em', color: secondaryColor, marginBottom: '1rem' }}>CERTIFICATE OF ACHIEVEMENT</div>
                    <h1 style={{ fontFamily, fontSize: '3rem', fontWeight: '400', color: primaryColor, fontStyle: 'italic' }}>Certificate</h1>
                    <div style={{ width: '100px', height: '2px', backgroundColor: secondaryColor, margin: '1rem auto' }} />
                  </div>
                  <div className="w-full max-w-lg">
                    <h2 style={{ fontFamily, fontSize: '2rem', color: primaryColor, marginBottom: '1rem' }}>{courseName || "Course Name"}</h2>
                    {trainingHours && (
                      <div style={{ fontFamily, fontSize: '1.1rem', color: primaryColor, marginBottom: '2rem', fontStyle: 'italic' }}>
                        - {trainingHours} {Number(trainingHours) === 1 ? 'Hour' : 'Hours'} -
                      </div>
                    )}
                    <p style={{ fontFamily, fontSize: '1.1rem', color: primaryColor, marginBottom: '2rem' }}>This certificate is proudly presented to</p>
                    <div className="my-6">
                      <div style={{ fontFamily: 'var(--font-signature)', fontSize: '2.75rem', color: primaryColor }}>{traineeName || "Trainee Name"}</div>
                      <div className="flex items-center justify-center gap-4">
                        <div className="h-px w-20" style={{ backgroundColor: primaryColor }} />
                        <div className="w-2 h-2 rotate-45" style={{ backgroundColor: secondaryColor }} />
                        <div className="h-px w-20" style={{ backgroundColor: primaryColor }} />
                      </div>
                    </div>
                    <p style={{ fontFamily, fontSize: '1rem', color: primaryColor, marginBottom: '1rem', fontStyle: 'italic' }}>For the successful completion of</p>
                    <h2 style={{ fontFamily, fontSize: '1.5rem', fontWeight: '600', color: primaryColor, marginBottom: '2rem' }}>{courseName || "Course Name"}</h2>
                    <div style={{ fontFamily: 'var(--font-space)', fontSize: '0.9rem', color: primaryColor }}>Awarded on {formatDateAsMonthDayYear(completionDate)}</div>
                  </div>
                </div>
                <div className="flex justify-center gap-24 mt-10 mb-4">
                  <div className="text-center">
                    <div style={{ fontFamily: 'var(--font-signature)', fontSize: '1.75rem', color: primaryColor }}>{directorName}</div>
                    <div className="w-40 h-px mx-auto my-2" style={{ backgroundColor: primaryColor }} />
                    <div style={{ fontFamily: 'var(--font-space)', fontSize: '0.65rem', color: primaryColor, letterSpacing: '0.15em' }}>{directorTitle}</div>
                  </div>
                  <div className="text-center">
                    <div style={{ fontFamily: 'var(--font-space)', fontSize: '1rem', fontWeight: 'bold', color: primaryColor }}>{organizationName}</div>
                    <div className="w-40 h-px mx-auto my-2" style={{ backgroundColor: primaryColor }} />
                    <div style={{ fontFamily: 'var(--font-space)', fontSize: '0.65rem', color: primaryColor, letterSpacing: '0.15em' }}>ORGANIZATION</div>
                  </div>
                </div>
              </div>
            </>
          )}

          {template === 'minimal' && (
            <>
              <div className="certificate-content">
                <div className="flex-1 flex flex-col items-center justify-center text-center w-full">
                  <div className="mb-8">
                    <h1 style={{ fontFamily, fontSize: '2rem', fontWeight: '300', color: primaryColor, letterSpacing: '0.5em', textTransform: 'uppercase' }}>Certificate</h1>
                  </div>
                  <div className="w-full max-w-lg">
                    <p style={{ fontFamily, fontSize: '0.9rem', color: primaryColor, marginBottom: '2rem' }}>This certifies that</p>
                    <div className="my-6">
                      <div style={{ fontFamily: 'var(--font-signature)', fontSize: '2.25rem', color: primaryColor }}>{traineeName || "Trainee Name"}</div>
                    </div>
                    <p style={{ fontFamily, fontSize: '0.9rem', color: primaryColor, marginBottom: '2rem' }}>has completed</p>
                    <h2 style={{ fontFamily, fontSize: '1.25rem', fontWeight: '500', color: primaryColor, marginBottom: '2rem' }}>{courseName || "Course Name"}</h2>
                    <div style={{ fontFamily: 'var(--font-space)', fontSize: '0.8rem', color: primaryColor }}>{formatDateAsMonthDayYear(completionDate)}</div>
                  </div>
                </div>
                <div className="flex justify-center gap-16 mt-8 mb-4">
                  <div className="text-center w-48">
                    <div style={{ fontFamily: 'var(--font-signature)', fontSize: '1.5rem', color: primaryColor }}>{directorName}</div>
                    <div className="h-px w-24 mx-auto my-1" style={{ backgroundColor: primaryColor }} />
                    <div style={{ fontFamily: 'var(--font-space)', fontSize: '0.6rem', color: primaryColor }}>{directorTitle}</div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    )
  }
)

Certificate.displayName = 'Certificate'
