import { useState, useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { toast } from 'sonner'
import { 
  ChartBar, 
  ChatCircle, 
  ListChecks, 
  ArrowsClockwise,
  SpinnerGap
} from '@phosphor-icons/react'
import { MilestoneCard } from '@/components/MilestoneCard'
import { CommunicationCard } from '@/components/CommunicationCard'
import { SentimentGauge } from '@/components/SentimentGauge'
import { RiskDashboard } from '@/components/RiskDashboard'
import { MilestoneTimeline } from '@/components/MilestoneTimeline'
import type { ProjectData, Communication } from '@/lib/types'
import { analyzeSentiment, calculateOverallSentiment, calculateRiskScore } from '@/lib/sentiment'

function App() {
  const [projectData] = useKV<ProjectData>('project-data', {
    projectName: '',
    milestones: [],
    communications: []
  })
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string | null>(null)
  const [analyzingComms, setAnalyzingComms] = useState<Set<string>>(new Set())
  const [activeTab, setActiveTab] = useState('overview')

  const selectedMilestone = projectData?.milestones.find(m => m.id === selectedMilestoneId)
  const milestoneCommunications = projectData?.communications.filter(
    c => c.milestoneId === selectedMilestoneId
  ) || []

  useEffect(() => {
    if (projectData && projectData.milestones.length > 0 && !selectedMilestoneId) {
      setSelectedMilestoneId(projectData.milestones[0].id)
    }
  }, [projectData, selectedMilestoneId])

  const handleAnalyzeCommunications = async () => {
    if (!selectedMilestoneId || !projectData) return

    const unanalyzedComms = milestoneCommunications.filter(c => !c.sentiment)
    
    if (unanalyzedComms.length === 0) {
      toast.info('All communications already analyzed')
      return
    }

    toast.info(`Analyzing ${unanalyzedComms.length} communications...`)
    setAnalyzingComms(new Set(unanalyzedComms.map(c => c.id)))

    const updatedComms: Communication[] = []

    for (const comm of unanalyzedComms) {
      try {
        const result = await analyzeSentiment(comm.content)
        updatedComms.push({
          ...comm,
          sentiment: result.sentiment,
          sentimentConfidence: result.confidence
        })
      } catch (error) {
        console.error('Error analyzing communication:', error)
        updatedComms.push({
          ...comm,
          sentiment: 'neutral',
          sentimentConfidence: 0.5
        })
      }
    }

    const allComms = projectData.communications.map(c => {
      const updated = updatedComms.find(uc => uc.id === c.id)
      return updated || c
    })

    const sentimentAnalysis = calculateOverallSentiment(
      allComms.filter(c => c.milestoneId === selectedMilestoneId)
    )

    const updatedMilestones = projectData.milestones.map(m => {
      if (m.id === selectedMilestoneId) {
        const riskScore = calculateRiskScore(m, sentimentAnalysis)
        return { ...m, riskScore }
      }
      return m
    })

    window.spark.kv.set('project-data', {
      ...projectData,
      communications: allComms,
      milestones: updatedMilestones
    })

    setAnalyzingComms(new Set())
    toast.success('Sentiment analysis complete!')
  }

  if (!projectData || projectData.milestones.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="text-center max-w-md">
          <h1 className="text-3xl font-bold mb-2">Project Pulse</h1>
          <p className="text-muted-foreground mb-6">
            No project data found. Please refresh to load sample data.
          </p>
        </div>
      </div>
    )
  }

  const overallSentiment = selectedMilestone 
    ? calculateOverallSentiment(milestoneCommunications)
    : calculateOverallSentiment(projectData.communications)

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Project Pulse</h1>
              <p className="text-sm text-muted-foreground">{projectData.projectName}</p>
            </div>
            {selectedMilestoneId && milestoneCommunications.some(c => !c.sentiment) && (
              <Button
                onClick={handleAnalyzeCommunications}
                disabled={analyzingComms.size > 0}
                className="gap-2"
              >
                {analyzingComms.size > 0 ? (
                  <SpinnerGap size={18} className="animate-spin" />
                ) : (
                  <ArrowsClockwise size={18} />
                )}
                Analyze Sentiment
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="overview" className="gap-2">
              <ChartBar size={18} />
              Overview
            </TabsTrigger>
            <TabsTrigger value="milestones" className="gap-2">
              <ListChecks size={18} />
              Milestones
            </TabsTrigger>
            <TabsTrigger value="communications" className="gap-2">
              <ChatCircle size={18} />
              Communications
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <RiskDashboard milestones={projectData.milestones} />

            <div>
              <h2 className="text-xl font-semibold mb-4">Project Timeline</h2>
              <MilestoneTimeline
                milestones={projectData.milestones}
                selectedId={selectedMilestoneId || undefined}
                onSelect={setSelectedMilestoneId}
              />
            </div>

            <Separator />

            {selectedMilestone && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h2 className="text-xl font-semibold mb-4">
                    Current: {selectedMilestone.title}
                  </h2>
                  <MilestoneCard
                    milestone={selectedMilestone}
                    onClick={() => setActiveTab('milestones')}
                    isSelected
                  />
                </div>

                <SentimentGauge analysis={overallSentiment} />
              </div>
            )}
          </TabsContent>

          <TabsContent value="milestones" className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-4">All Milestones</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {projectData.milestones.map(milestone => (
                  <MilestoneCard
                    key={milestone.id}
                    milestone={milestone}
                    onClick={() => setSelectedMilestoneId(milestone.id)}
                    isSelected={milestone.id === selectedMilestoneId}
                  />
                ))}
              </div>
            </div>

            {selectedMilestone && (
              <>
                <Separator />
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Milestone Details</h3>
                    <div className="space-y-3 text-sm">
                      <div>
                        <p className="text-muted-foreground">Description</p>
                        <p className="font-medium">{selectedMilestone.description}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Duration</p>
                        <p className="font-medium">
                          {new Date(selectedMilestone.startDate).toLocaleDateString()} -{' '}
                          {new Date(selectedMilestone.endDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Team Members</p>
                        <p className="font-medium">{selectedMilestone.teamMembers.join(', ')}</p>
                      </div>
                    </div>
                  </div>
                  <SentimentGauge
                    analysis={calculateOverallSentiment(milestoneCommunications)}
                  />
                </div>
              </>
            )}
          </TabsContent>

          <TabsContent value="communications" className="space-y-6">
            {selectedMilestone && (
              <>
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-semibold">Communications</h2>
                    <p className="text-sm text-muted-foreground">
                      {selectedMilestone.title} - {milestoneCommunications.length} messages
                    </p>
                  </div>
                </div>

                <ScrollArea className="h-[600px] pr-4">
                  <div className="space-y-3">
                    {milestoneCommunications.length > 0 ? (
                      milestoneCommunications.map(comm => (
                        <CommunicationCard key={comm.id} communication={comm} />
                      ))
                    ) : (
                      <div className="text-center py-12 text-muted-foreground">
                        No communications for this milestone yet.
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}

export default App