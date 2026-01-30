import { useState } from 'react'
import { DHHSExceptionCheckSheet } from '@/components/DHHSExceptionCheckSheet'
import { SignaturePad } from '@/components/SignaturePad'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Printer } from '@phosphor-icons/react'
import { toast } from 'sonner'
import { printWithOrientation } from '@/lib/print'

interface DHHSServiceAreas {
  esa: boolean
  sesa: boolean
  nsa: boolean
  csa: boolean
  wsa: boolean
}

interface DHHSServices {
  intensiveFamilyPreservation: boolean
  intensiveFamilyReunification: boolean
  familySupportServices: boolean
  parentingTimeSupervised: boolean
  agencySupportedFosterCare: boolean
  agencySupportedRespiteCare: boolean
  transitionalLiving: boolean
  reportingCenter: boolean
  drugTesting: boolean
  groupHome: boolean
  emergencyShelterCare: boolean
  inHomeSafety: boolean
  soberlinkBreathalyzer: boolean
  boysTownInHome: boolean
  restoringHope: boolean
}

function DHHSExceptionGenerator() {
  const [dhhsContractorName, setDhhsContractorName] = useState('Epworth Village')
  const [dhhsDateSubmitted, setDhhsDateSubmitted] = useState(new Date().toISOString().split('T')[0])
  const [dhhsIndividualName, setDhhsIndividualName] = useState('')
  const [dhhsPreviousNames, setDhhsPreviousNames] = useState('')
  const [dhhsDateOfBirth, setDhhsDateOfBirth] = useState('')
  const [dhhsHasCriminalHistory, setDhhsHasCriminalHistory] = useState(false)
  const [dhhsDoesNotMeetEducation, setDhhsDoesNotMeetEducation] = useState(false)
  const [contractorSignatureImage, setContractorSignatureImage] = useState('')
  const [signatureMode, setSignatureMode] = useState<'draw' | 'upload'>('draw')
  const [dhhsServiceAreas, setDhhsServiceAreas] = useState<DHHSServiceAreas>({
    esa: false, sesa: false, nsa: false, csa: false, wsa: false
  })
  const [dhhsServices, setDhhsServices] = useState<DHHSServices>({
    intensiveFamilyPreservation: false,
    intensiveFamilyReunification: false,
    familySupportServices: false,
    parentingTimeSupervised: false,
    agencySupportedFosterCare: false,
    agencySupportedRespiteCare: false,
    transitionalLiving: false,
    reportingCenter: false,
    drugTesting: false,
    groupHome: false,
    emergencyShelterCare: false,
    inHomeSafety: false,
    soberlinkBreathalyzer: false,
    boysTownInHome: false,
    restoringHope: false
  })

  const handlePrintDHHSForm = () => {
    if (!dhhsIndividualName) {
      toast.error('Please enter the individual\'s name')
      return
    }
    printWithOrientation('portrait')
    toast.success('DHHS Exception Check Sheet ready to print!')
  }

  const handleSignatureUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setContractorSignatureImage(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <>
      <div className="no-print">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <Card className="p-6">
              <h2
                className="text-2xl font-semibold mb-6 text-primary"
                style={{ fontFamily: 'var(--font-space)' }}
              >
                Exception Type
              </h2>
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="criminal-history"
                    checked={dhhsHasCriminalHistory}
                    onCheckedChange={(checked) => setDhhsHasCriminalHistory(checked as boolean)}
                  />
                  <Label htmlFor="criminal-history" style={{ fontFamily: 'var(--font-space)' }}>
                    Individual has a Criminal History Record
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="education-requirement"
                    checked={dhhsDoesNotMeetEducation}
                    onCheckedChange={(checked) => setDhhsDoesNotMeetEducation(checked as boolean)}
                  />
                  <Label htmlFor="education-requirement" style={{ fontFamily: 'var(--font-space)' }}>
                    Individual does not meet minimum Educational Requirement
                  </Label>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2
                className="text-2xl font-semibold mb-6 text-primary"
                style={{ fontFamily: 'var(--font-space)' }}
              >
                Contractor & Individual Information
              </h2>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="dhhs-contractor" style={{ fontFamily: 'var(--font-space)' }}>
                      Contractor/Subrecipient Name
                    </Label>
                    <Input
                      id="dhhs-contractor"
                      value={dhhsContractorName}
                      onChange={(e) => setDhhsContractorName(e.target.value)}
                      placeholder="Epworth Village"
                      className="mt-2"
                      style={{ fontFamily: 'var(--font-space)' }}
                    />
                  </div>
                  <div>
                    <Label htmlFor="dhhs-date-submitted" style={{ fontFamily: 'var(--font-space)' }}>
                      Date Submitted
                    </Label>
                    <Input
                      id="dhhs-date-submitted"
                      type="date"
                      value={dhhsDateSubmitted}
                      onChange={(e) => setDhhsDateSubmitted(e.target.value)}
                      className="mt-2"
                      style={{ fontFamily: 'var(--font-space)' }}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="dhhs-individual-name" style={{ fontFamily: 'var(--font-space)' }}>
                    Individual's Full Name (First, Middle, Last) *
                  </Label>
                  <Input
                    id="dhhs-individual-name"
                    value={dhhsIndividualName}
                    onChange={(e) => setDhhsIndividualName(e.target.value)}
                    placeholder="Enter full name"
                    className="mt-2"
                    style={{ fontFamily: 'var(--font-space)' }}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="dhhs-previous-names" style={{ fontFamily: 'var(--font-space)' }}>
                      Previous Names Used
                    </Label>
                    <Input
                      id="dhhs-previous-names"
                      value={dhhsPreviousNames}
                      onChange={(e) => setDhhsPreviousNames(e.target.value)}
                      placeholder="Any previous names"
                      className="mt-2"
                      style={{ fontFamily: 'var(--font-space)' }}
                    />
                  </div>
                  <div>
                    <Label htmlFor="dhhs-dob" style={{ fontFamily: 'var(--font-space)' }}>
                      Date of Birth
                    </Label>
                    <Input
                      id="dhhs-dob"
                      type="date"
                      value={dhhsDateOfBirth}
                      onChange={(e) => setDhhsDateOfBirth(e.target.value)}
                      className="mt-2"
                      style={{ fontFamily: 'var(--font-space)' }}
                    />
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2
                className="text-2xl font-semibold mb-6 text-primary"
                style={{ fontFamily: 'var(--font-space)' }}
              >
                Service Areas
              </h2>
              <div className="flex flex-wrap gap-4">
                {(['esa', 'sesa', 'nsa', 'csa', 'wsa'] as const).map((area) => (
                  <div key={area} className="flex items-center space-x-2">
                    <Checkbox
                      id={`area-${area}`}
                      checked={dhhsServiceAreas[area]}
                      onCheckedChange={(checked) => setDhhsServiceAreas(prev => ({ ...prev, [area]: checked as boolean }))}
                    />
                    <Label htmlFor={`area-${area}`} style={{ fontFamily: 'var(--font-space)' }}>
                      {area.toUpperCase()}
                    </Label>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h2
                className="text-2xl font-semibold mb-6 text-primary"
                style={{ fontFamily: 'var(--font-space)' }}
              >
                Services Provided
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {[ 
                  { key: 'intensiveFamilyPreservation', label: 'Intensive Family Preservation' },
                  { key: 'intensiveFamilyReunification', label: 'Intensive Family Reunification' },
                  { key: 'familySupportServices', label: 'Family Support Services' },
                  { key: 'parentingTimeSupervised', label: 'Parenting Time/Supervised Visitation' },
                  { key: 'agencySupportedFosterCare', label: 'Agency Supported Foster Care' },
                  { key: 'agencySupportedRespiteCare', label: 'Agency Supported Respite Care' },
                  { key: 'transitionalLiving', label: 'Transitional Living' },
                  { key: 'reportingCenter', label: 'Reporting Center' },
                  { key: 'drugTesting', label: 'Drug Testing' },
                  { key: 'groupHome', label: 'Group Home' },
                  { key: 'emergencyShelterCare', label: 'Emergency Shelter Care' },
                  { key: 'inHomeSafety', label: 'In Home Safety' },
                  { key: 'soberlinkBreathalyzer', label: 'Soberlink Breathalyzer Alcohol Monitoring' },
                  { key: 'boysTownInHome', label: 'Boys Town In Home Family Services' },
                  { key: 'restoringHope', label: 'Restoring HOPE Cultural Ambassador' },
                ].map(({ key, label }) => (
                  <div key={key} className="flex items-center space-x-2">
                    <Checkbox
                      id={`service-${key}`}
                      checked={dhhsServices[key as keyof DHHSServices]}
                      onCheckedChange={(checked) => setDhhsServices(prev => ({ ...prev, [key]: checked as boolean }))}
                    />
                    <Label htmlFor={`service-${key}`} className="text-sm" style={{ fontFamily: 'var(--font-space)' }}>
                      {label}
                    </Label>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h2
                className="text-2xl font-semibold mb-6 text-primary"
                style={{ fontFamily: 'var(--font-space)' }}
              >
                Contractor Representative Signature
              </h2>
              <div className="space-y-4">
                <div className="flex gap-2 mb-4">
                  <Button
                    type="button"
                    variant={signatureMode === 'draw' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSignatureMode('draw')}
                  >
                    Draw Signature
                  </Button>
                  <Button
                    type="button"
                    variant={signatureMode === 'upload' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSignatureMode('upload')}
                  >
                    Upload Image
                  </Button>
                </div>

                {signatureMode === 'draw' && !contractorSignatureImage && (
                  <SignaturePad
                    onSave={setContractorSignatureImage}
                    width={350}
                    height={120}
                  />
                )}

                {signatureMode === 'upload' && !contractorSignatureImage && (
                  <div>
                    <Label htmlFor="signature-upload" style={{ fontFamily: 'var(--font-space)' }}>
                      Upload Signature Image
                    </Label>
                    <Input
                      id="signature-upload"
                      type="file"
                      accept="image/*"
                      onChange={handleSignatureUpload}
                      className="mt-2"
                      style={{ fontFamily: 'var(--font-space)' }}
                    />
                  </div>
                )}

                {contractorSignatureImage && (
                  <div className="space-y-2">
                    <Label style={{ fontFamily: 'var(--font-space)' }}>Current Signature</Label>
                    <div className="flex items-center gap-4">
                      <div className="border rounded p-2 bg-white">
                        <img
                          src={contractorSignatureImage}
                          alt="Signature Preview"
                          className="h-12 object-contain"
                        />
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setContractorSignatureImage('')}
                      >
                        Remove
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </Card>

            <Button
              onClick={handlePrintDHHSForm}
              disabled={!dhhsIndividualName}
              className="w-full gap-2"
              size="lg"
            >
              <Printer weight="duotone" size={20} />
              Print DHHS Exception Check Sheet
            </Button>
          </div>

          <div>
            <Card className="p-6">
              <h2
                className="text-2xl font-semibold mb-6 text-primary"
                style={{ fontFamily: 'var(--font-space)' }}
              >
                Preview
              </h2>
              <div className="dhhs-form-preview border-2 border-border rounded-lg overflow-hidden bg-white">
                <div className="w-full" style={{ aspectRatio: '8.5 / 11' }}>
                  <DHHSExceptionCheckSheet
                    contractorName={dhhsContractorName}
                    dateSubmitted={dhhsDateSubmitted}
                    individualName={dhhsIndividualName}
                    previousNames={dhhsPreviousNames}
                    dateOfBirth={dhhsDateOfBirth}
                    hasCriminalHistory={dhhsHasCriminalHistory}
                    doesNotMeetEducation={dhhsDoesNotMeetEducation}
                    serviceAreas={dhhsServiceAreas}
                    services={dhhsServices}
                    contractorSignatureImage={contractorSignatureImage}
                  />
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
      <div className="print-only">
        {dhhsIndividualName && (
          <div className="print-dhhs-form">
            <DHHSExceptionCheckSheet
              contractorName={dhhsContractorName}
              dateSubmitted={dhhsDateSubmitted}
              individualName={dhhsIndividualName}
              previousNames={dhhsPreviousNames}
              dateOfBirth={dhhsDateOfBirth}
              hasCriminalHistory={dhhsHasCriminalHistory}
              doesNotMeetEducation={dhhsDoesNotMeetEducation}
              serviceAreas={dhhsServiceAreas}
              services={dhhsServices}
              contractorSignatureImage={contractorSignatureImage}
            />
          </div>
        )}
      </div>
    </>
  )
}

export default DHHSExceptionGenerator
