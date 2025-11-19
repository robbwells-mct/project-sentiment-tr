export type MilestoneStatus = 'completed' | 'in-progress' | 'at-risk' | 'planned'

export type SentimentScore = 'positive' | 'negative' | 'neutral' | 'mixed'

export interface Milestone {
  id: string
  title: string
  description: string
  status: MilestoneStatus
  startDate: string
  endDate: string
  progress: number
  riskScore: number
  teamMembers: string[]
}

export interface Communication {
  id: string
  milestoneId: string
  type: 'email' | 'teams' | 'task'
  sender: string
  senderAvatar: string
  content: string
  timestamp: string
  sentiment?: SentimentScore
  sentimentConfidence?: number
}

export interface SentimentAnalysis {
  overall: SentimentScore
  confidence: number
  positive: number
  negative: number
  neutral: number
  mixed: number
  trend: 'improving' | 'declining' | 'stable'
}

export interface EngagementMetrics {
  communicationFrequency: number
  averageResponseTime: number
  activeMembers: number
  totalMembers: number
  engagementScore: number
}

export interface ProjectData {
  projectName: string
  milestones: Milestone[]
  communications: Communication[]
}