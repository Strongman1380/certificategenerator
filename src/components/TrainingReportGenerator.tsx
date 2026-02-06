import { useEffect, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { StaffTrainingReport } from '@/components/StaffTrainingReport'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Printer, Plus, Trash } from '@phosphor-icons/react'
import { toast } from 'sonner'
import { printWithOrientation } from '@/lib/print'

interface BatchStaff {
  id: string
  name: string
}

interface ContentItem {
  id: string
  value: string
}

interface TrainingSession {
  id: string
  topic: string
  date: string
  hours: string
  referenceNumber: string
  sponsor: string
  site: string
  content: ContentItem[]
}

function TrainingReportGenerator() {
  const [trainingSessions, setTrainingSessions] = useState<TrainingSession[]>([{
    id: uuidv4(),
    topic: '',
    date: new Date().toISOString().split('T')[0],
    hours: '',
    referenceNumber: '',
    sponsor: '',
    site: '',
    content: [{ id: uuidv4(), value: '' }]
  }])
  const [batchStaff, setBatchStaff] = useState<BatchStaff[]>(() => {
    try {
      const stored = localStorage.getItem('batch-staff')
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  })
  const [newStaffName, setNewStaffName] = useState('')

  const updateTrainingSession = (sessionId: string, field: keyof TrainingSession, value: string) => {
    setTrainingSessions(prev =>
      prev.map(session =>
        session.id === sessionId ? { ...session, [field]: value } : session
      )
    )
  }

  const updateTrainingContent = (sessionId: string, contentId: string, value: string) => {
    setTrainingSessions(prev =>
      prev.map(session => {
        if (session.id === sessionId) {
          const updatedContent = session.content.map(item =>
            item.id === contentId ? { ...item, value } : item
          )
          return { ...session, content: updatedContent }
        }
        return session
      })
    )
  }

  const addTrainingContentItem = (sessionId: string) => {
    setTrainingSessions(prev =>
      prev.map(session =>
        session.id === sessionId
          ? { ...session, content: [...session.content, { id: uuidv4(), value: '' }] }
          : session
      )
    )
  }

  const removeTrainingContentItem = (sessionId: string, contentId: string) => {
    setTrainingSessions(prev =>
      prev.map(session => {
        if (session.id === sessionId) {
          const updatedContent = session.content.filter(item => item.id !== contentId)
          return { ...session, content: updatedContent }
        }
        return session
      })
    )
  }

  const addTrainingSession = () => {
    setTrainingSessions(prev => [
      ...prev,
      {
        id: uuidv4(),
        topic: '',
        date: new Date().toISOString().split('T')[0],
        hours: '',
        referenceNumber: '',
        sponsor: '',
        site: '',
        content: [{ id: uuidv4(), value: '' }]
      }
    ])
  }

  const removeTrainingSession = (sessionId: string) => {
    if (trainingSessions.length > 1) {
      setTrainingSessions(prev => prev.filter(session => session.id !== sessionId))
    }
  }

  useEffect(() => {
    try {
      localStorage.setItem('batch-staff', JSON.stringify(batchStaff))
    } catch {
      // best-effort persistence only
    }
  }, [batchStaff])

  const staffList = batchStaff ?? []

  const isTrainingReportValid = staffList.length > 0 && trainingSessions.length > 0

  const addBatchStaff = () => {
    if (!newStaffName.trim()) {
      toast.error('Please enter a staff name')
      return
    }

    setBatchStaff(current => [
      ...(current ?? []),
      { id: uuidv4(), name: newStaffName.trim() }
    ])
    setNewStaffName('')
    toast.success('Staff member added to batch')
  }

  const removeBatchStaff = (id: string) => {
    setBatchStaff(current => (current ?? []).filter(s => s.id !== id))
    toast.success('Staff member removed from batch')
  }

  const handlePrintTrainingReports = () => {
    if (!isTrainingReportValid) {
      toast.error('Please add at least one staff member and one training session')
      return
    }
    printWithOrientation('portrait')
    toast.success(`${staffList.length * trainingSessions.length} training reports ready to print!`)
  }

  return (
    <>
      <div className="no-print">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            {trainingSessions.map((session, sessionIndex) => (
              <Card key={session.id} className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2
                    className="text-2xl font-semibold text-primary"
                    style={{ fontFamily: 'var(--font-space)' }}
                  >
                    Training Session #{sessionIndex + 1}
                  </h2>
                  {trainingSessions.length > 1 && (
                    <Button
                      onClick={() => removeTrainingSession(session.id)}
                      size="sm"
                      variant="destructive"
                    >
                      <Trash size={16} className="mr-2" />
                      Remove
                    </Button>
                  )}
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor={`training-topic-${session.id}`} style={{ fontFamily: 'var(--font-space)' }}>
                      Training Topic/Purpose
                    </Label>
                    <Input
                      id={`training-topic-${session.id}`}
                      value={session.topic}
                      onChange={(e) => updateTrainingSession(session.id, 'topic', e.target.value)}
                      placeholder="e.g., Adolescent Development"
                      className="mt-2"
                      style={{ fontFamily: 'var(--font-space)' }}
                    />
                  </div>

                  <div>
                    <Label htmlFor={`training-date-${session.id}`} style={{ fontFamily: 'var(--font-space)' }}>
                      Date of Training
                    </Label>
                    <Input
                      id={`training-date-${session.id}`}
                      type="date"
                      value={session.date}
                      onChange={(e) => updateTrainingSession(session.id, 'date', e.target.value)}
                      className="mt-2"
                      style={{ fontFamily: 'var(--font-space)' }}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor={`training-hours-${session.id}`} style={{ fontFamily: 'var(--font-space)' }}>
                        Training Hours
                      </Label>
                      <Input
                        id={`training-hours-${session.id}`}
                        value={session.hours}
                        onChange={(e) => updateTrainingSession(session.id, 'hours', e.target.value)}
                        placeholder="e.g., 1"
                        className="mt-2"
                        style={{ fontFamily: 'var(--font-space)' }}
                      />
                    </div>

                    <div>
                      <Label htmlFor={`training-ref-${session.id}`} style={{ fontFamily: 'var(--font-space)' }}>
                        Reference Number
                      </Label>
                      <Input
                        id={`training-ref-${session.id}`}
                        value={session.referenceNumber}
                        onChange={(e) => updateTrainingSession(session.id, 'referenceNumber', e.target.value)}
                        placeholder="Reference #"
                        className="mt-2"
                        style={{ fontFamily: 'var(--font-space)' }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor={`training-sponsor-${session.id}`} style={{ fontFamily: 'var(--font-space)' }}>
                        Training Sponsor
                      </Label>
                      <Input
                        id={`training-sponsor-${session.id}`}
                        value={session.sponsor}
                        onChange={(e) => updateTrainingSession(session.id, 'sponsor', e.target.value)}
                        placeholder="Sponsor name"
                        className="mt-2"
                        style={{ fontFamily: 'var(--font-space)' }}
                      />
                    </div>

                    <div>
                      <Label htmlFor={`training-site-${session.id}`} style={{ fontFamily: 'var(--font-space)' }}>
                        Training Site
                      </Label>
                      <Input
                        id={`training-site-${session.id}`}
                        value={session.site}
                        onChange={(e) => updateTrainingSession(session.id, 'site', e.target.value)}
                        placeholder="Training location"
                        className="mt-2"
                        style={{ fontFamily: 'var(--font-space)' }}
                      />
                    </div>
                  </div>

                  <Separator className="my-4" />

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <Label style={{ fontFamily: 'var(--font-space)' }}>
                        Content of this Training
                      </Label>
                      <Button
                        onClick={() => addTrainingContentItem(session.id)}
                        size="sm"
                        variant="outline"
                      >
                        <Plus size={16} className="mr-2" />
                        Add Item
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2" style={{ fontFamily: 'var(--font-space)' }}>
                      Add bullet points describing the training content
                    </p>
                    <div className="space-y-2 mt-2">
                      {session.content.map((item, index) => (
                        <div key={item.id} className="flex items-center gap-2">
                          <span className="text-muted-foreground">&#8226;</span>
                          <Input
                            value={item.value}
                            onChange={(e) => updateTrainingContent(session.id, item.id, e.target.value)}
                            placeholder={`Content item ${index + 1}`}
                            style={{ fontFamily: 'var(--font-space)' }}
                          />
                          <Button
                            onClick={() => removeTrainingContentItem(session.id, item.id)}
                            size="icon"
                            variant="ghost"
                          >
                            <Trash size={16} />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            ))}

            <Button
              onClick={addTrainingSession}
              className="w-full gap-2"
              variant="outline"
            >
              <Plus size={16} className="mr-2" />
              Add Another Training Session
            </Button>

            <Card className="p-6">
              <h2
                className="text-2xl font-semibold mb-6 text-primary"
                style={{ fontFamily: 'var(--font-space)' }}
              >
                Staff List (Bulk Creation)
              </h2>
              <p className="text-sm text-muted-foreground mb-4" style={{ fontFamily: 'var(--font-space)' }}>
                Add staff members to generate training reports for each person.
              </p>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="staff-name" style={{ fontFamily: 'var(--font-space)' }}>
                    Add Staff Members
                  </Label>
                  <div className="flex gap-2 mt-2">
                    <Input
                      id="staff-name"
                      value={newStaffName}
                      onChange={(e) => setNewStaffName(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && addBatchStaff()}
                      placeholder="Enter staff name"
                      style={{ fontFamily: 'var(--font-space)' }}
                    />
                    <Button
                      onClick={addBatchStaff}
                      size="icon"
                      variant="secondary"
                    >
                      <Plus weight="bold" size={20} />
                    </Button>
                  </div>
                </div>

                {staffList.length > 0 && (
                  <div>
                    <Label style={{ fontFamily: 'var(--font-space)' }}>
                      Staff List ({staffList.length})
                    </Label>
                    <ScrollArea className="h-48 w-full border rounded-md mt-2 p-2">
                      <div className="space-y-2">
                        {staffList.map((staff) => (
                          <div
                            key={staff.id}
                            className="flex items-center justify-between p-2 rounded-md bg-muted hover:bg-muted/80 transition-colors"
                          >
                            <span style={{ fontFamily: 'var(--font-space)' }}>
                              {staff.name}
                            </span>
                            <Button
                              onClick={() => removeBatchStaff(staff.id)}
                              size="icon"
                              variant="ghost"
                              className="h-8 w-8"
                            >
                              <Trash weight="duotone" size={16} />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  </div>
                )}

                <Button
                  onClick={handlePrintTrainingReports}
                  disabled={!isTrainingReportValid}
                  className="w-full gap-2"
                  size="lg"
                >
                  <Printer weight="duotone" size={20} />
                  Print Training Reports ({staffList.length})
                </Button>
              </div>
            </Card>
          </div>

          <div>
            <Card className="p-6">
              <h2
                className="text-2xl font-semibold mb-6 text-primary"
                style={{ fontFamily: 'var(--font-space)' }}
              >
                Preview
              </h2>
              <div className="training-report-preview border-2 border-border rounded-lg overflow-hidden bg-white">
                <div className="w-full" style={{ aspectRatio: '8.5 / 11' }}>
                  <StaffTrainingReport
                    employeeName={staffList[0]?.name || ''}
                    trainingTopic={trainingSessions[0]?.topic || ''}
                    trainingDate={trainingSessions[0]?.date || ''}
                    trainingHours={trainingSessions[0]?.hours || ''}
                    referenceNumber={trainingSessions[0]?.referenceNumber || ''}
                    trainingSponsor={trainingSessions[0]?.sponsor || ''}
                    trainingSite={trainingSessions[0]?.site || ''}
                    contentItems={trainingSessions[0]?.content.map(item => item.value) || []}
                  />
                </div>
              </div>
              {(staffList.length > 1 || trainingSessions.length > 1) && (
                <p className="text-sm text-muted-foreground mt-4 text-center" style={{ fontFamily: 'var(--font-space)' }}>
                  Showing preview for first staff member and first training session.
                  All {staffList.length} staff members x {trainingSessions.length} training sessions = {staffList.length * trainingSessions.length} reports will be printed.
                </p>
              )}
            </Card>
          </div>
        </div>
      </div>
      <div className="print-only">
        {isTrainingReportValid && staffList.map((staff) => (
          trainingSessions.map((session) => (
            <div key={`${staff.id}-${session.id}`} className="print-training-report">
              <StaffTrainingReport
                employeeName={staff.name}
                trainingTopic={session.topic}
                trainingDate={session.date}
                trainingHours={session.hours}
                referenceNumber={session.referenceNumber}
                trainingSponsor={session.sponsor}
                trainingSite={session.site}
                contentItems={session.content.map(item => item.value)}
              />
            </div>
          ))
        ))}
      </div>
    </>
  )
}

export default TrainingReportGenerator
