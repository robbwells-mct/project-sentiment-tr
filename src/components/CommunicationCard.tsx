import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { EnvelopeSimple, Chat, CheckSquare } from '@phosphor-icons/react'
import type { Communication } from '@/lib/types'
import { cn } from '@/lib/utils'

interface CommunicationCardProps {
  communication: Communication
}

export function CommunicationCard({ communication }: CommunicationCardProps) {
  const typeConfig = {
    email: {
      icon: EnvelopeSimple,
      label: 'Email',
      color: 'bg-primary/10 text-primary'
    },
    teams: {
      icon: Chat,
      label: 'Teams',
      color: 'bg-info/10 text-info'
    },
    task: {
      icon: CheckSquare,
      label: 'Task',
      color: 'bg-accent/10 text-accent-foreground'
    }
  }

  const sentimentConfig = {
    positive: 'bg-success/10 text-success border-success/20',
    negative: 'bg-destructive/10 text-destructive border-destructive/20',
    neutral: 'bg-muted text-muted-foreground border-border',
    mixed: 'bg-warning/10 text-warning border-warning/20'
  }

  const config = typeConfig[communication.type]
  const TypeIcon = config.icon
  const initials = communication.sender.split(' ').map(n => n[0]).join('').toUpperCase()

  return (
    <Card className="p-4">
      <div className="flex gap-3">
        <Avatar className="w-10 h-10 flex-shrink-0">
          <AvatarFallback className="bg-primary text-primary-foreground text-sm">
            {initials}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex-1">
              <p className="font-medium text-sm">{communication.sender}</p>
              <p className="text-xs text-muted-foreground">
                {new Date(communication.timestamp).toLocaleString()}
              </p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <Badge variant="outline" className={cn('text-xs', config.color)}>
                <TypeIcon size={12} weight="bold" className="mr-1" />
                {config.label}
              </Badge>
              {communication.sentiment && (
                <Badge
                  variant="outline"
                  className={cn('text-xs capitalize', sentimentConfig[communication.sentiment])}
                >
                  {communication.sentiment}
                </Badge>
              )}
            </div>
          </div>

          <p className="text-sm leading-relaxed">{communication.content}</p>

          {communication.sentimentConfidence && (
            <p className="text-xs text-muted-foreground mt-2">
              Confidence: {Math.round(communication.sentimentConfidence * 100)}%
            </p>
          )}
        </div>
      </div>
    </Card>
  )
}