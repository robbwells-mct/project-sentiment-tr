import { CheckCircle, Warning, Clock, Circle } from '@phosphor-icons/react'
import type { Milestone } from '@/lib/types'
import { cn } from '@/lib/utils'

interface MilestoneTimelineProps {
  milestones: Milestone[]
  selectedId?: string
  onSelect: (id: string) => void
}

export function MilestoneTimeline({ milestones, selectedId, onSelect }: MilestoneTimelineProps) {
  const statusConfig = {
    completed: {
      icon: CheckCircle,
      color: 'bg-success text-white',
      lineColor: 'bg-success'
    },
    'in-progress': {
      icon: Clock,
      color: 'bg-info text-white',
      lineColor: 'bg-info'
    },
    'at-risk': {
      icon: Warning,
      color: 'bg-destructive text-white',
      lineColor: 'bg-destructive'
    },
    planned: {
      icon: Circle,
      color: 'bg-muted text-muted-foreground',
      lineColor: 'bg-border'
    }
  }

  return (
    <div className="relative">
      <div className="flex items-start gap-0 overflow-x-auto pb-4">
        {milestones.map((milestone, index) => {
          const config = statusConfig[milestone.status]
          const StatusIcon = config.icon
          const isSelected = milestone.id === selectedId
          const isLast = index === milestones.length - 1

          return (
            <div key={milestone.id} className="flex items-start flex-shrink-0">
              <div className="flex flex-col items-center">
                <button
                  onClick={() => onSelect(milestone.id)}
                  className={cn(
                    'w-12 h-12 rounded-full flex items-center justify-center transition-all',
                    config.color,
                    isSelected && 'ring-4 ring-primary/30 scale-110',
                    'hover:scale-105'
                  )}
                >
                  <StatusIcon size={24} weight="bold" />
                </button>
                
                <div className="text-center mt-2 w-32">
                  <p className={cn(
                    'text-sm font-semibold mb-0.5',
                    isSelected && 'text-primary'
                  )}>
                    {milestone.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(milestone.endDate).toLocaleDateString()}
                  </p>
                  <p className="text-xs font-medium mt-1">
                    {milestone.progress}% complete
                  </p>
                </div>
              </div>

              {!isLast && (
                <div className="flex items-center pt-6 px-4">
                  <div className={cn('h-1 w-16', config.lineColor)} />
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}