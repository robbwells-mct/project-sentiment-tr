import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { CheckCircle, Warning, Clock, Circle } from '@phosphor-icons/react'
import type { Milestone } from '@/lib/types'
import { cn } from '@/lib/utils'

interface MilestoneCardProps {
  milestone: Milestone
  onClick: () => void
  isSelected?: boolean
}

export function MilestoneCard({ milestone, onClick, isSelected }: MilestoneCardProps) {
  const statusConfig = {
    completed: {
      icon: CheckCircle,
      color: 'bg-success text-white',
      label: 'Completed'
    },
    'in-progress': {
      icon: Clock,
      color: 'bg-info text-white',
      label: 'In Progress'
    },
    'at-risk': {
      icon: Warning,
      color: 'bg-destructive text-white',
      label: 'At Risk'
    },
    planned: {
      icon: Circle,
      color: 'bg-muted text-muted-foreground',
      label: 'Planned'
    }
  }

  const config = statusConfig[milestone.status]
  const StatusIcon = config.icon

  return (
    <Card
      className={cn(
        'p-6 cursor-pointer transition-all hover:shadow-md',
        isSelected && 'ring-2 ring-primary'
      )}
      onClick={onClick}
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex-1">
          <h3 className="font-semibold text-lg mb-1">{milestone.title}</h3>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {milestone.description}
          </p>
        </div>
        <Badge className={cn('flex items-center gap-1.5', config.color)}>
          <StatusIcon size={14} weight="bold" />
          {config.label}
        </Badge>
      </div>

      <div className="space-y-3">
        <div>
          <div className="flex items-center justify-between text-sm mb-1.5">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-semibold">{milestone.progress}%</span>
          </div>
          <Progress value={milestone.progress} className="h-2" />
        </div>

        {milestone.riskScore > 0 && (
          <div>
            <div className="flex items-center justify-between text-sm mb-1.5">
              <span className="text-muted-foreground">Risk Score</span>
              <span
                className={cn(
                  'font-semibold',
                  milestone.riskScore > 60 && 'text-destructive',
                  milestone.riskScore > 30 && milestone.riskScore <= 60 && 'text-warning',
                  milestone.riskScore <= 30 && 'text-success'
                )}
              >
                {milestone.riskScore}%
              </span>
            </div>
            <Progress
              value={milestone.riskScore}
              className="h-2"
            />
          </div>
        )}

        <div className="flex items-center justify-between text-sm pt-2 border-t">
          <span className="text-muted-foreground">
            {new Date(milestone.startDate).toLocaleDateString()} - {new Date(milestone.endDate).toLocaleDateString()}
          </span>
          <span className="text-muted-foreground">
            {milestone.teamMembers.length} members
          </span>
        </div>
      </div>
    </Card>
  )
}