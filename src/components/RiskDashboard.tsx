import { Card } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Warning, CheckCircle, Info } from '@phosphor-icons/react'
import type { Milestone } from '@/lib/types'
import { cn } from '@/lib/utils'

interface RiskDashboardProps {
  milestones: Milestone[]
}

export function RiskDashboard({ milestones }: RiskDashboardProps) {
  const highRisk = milestones.filter(m => m.riskScore > 60)
  const mediumRisk = milestones.filter(m => m.riskScore > 30 && m.riskScore <= 60)
  const lowRisk = milestones.filter(m => m.riskScore <= 30)

  const overallHealth = milestones.length > 0
    ? milestones.reduce((acc, m) => acc + m.riskScore, 0) / milestones.length
    : 0

  const completed = milestones.filter(m => m.status === 'completed').length
  const total = milestones.length
  const completionRate = total > 0 ? (completed / total) * 100 : 0

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Project Health</p>
              <p className={cn(
                'text-3xl font-bold',
                overallHealth > 60 && 'text-destructive',
                overallHealth > 30 && overallHealth <= 60 && 'text-warning',
                overallHealth <= 30 && 'text-success'
              )}>
                {Math.round(100 - overallHealth)}%
              </p>
            </div>
            <div className={cn(
              'w-12 h-12 rounded-full flex items-center justify-center',
              overallHealth > 60 && 'bg-destructive/10',
              overallHealth > 30 && overallHealth <= 60 && 'bg-warning/10',
              overallHealth <= 30 && 'bg-success/10'
            )}>
              {overallHealth <= 30 ? (
                <CheckCircle size={24} weight="bold" className="text-success" />
              ) : (
                <Warning size={24} weight="bold" className={overallHealth > 60 ? 'text-destructive' : 'text-warning'} />
              )}
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            Based on {milestones.length} milestone{milestones.length !== 1 ? 's' : ''}
          </p>
        </Card>

        <Card className="p-6">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Completion Rate</p>
            <p className="text-3xl font-bold">{Math.round(completionRate)}%</p>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            {completed} of {total} milestones completed
          </p>
        </Card>

        <Card className="p-6">
          <div>
            <p className="text-sm text-muted-foreground mb-1">High Risk Items</p>
            <p className={cn(
              'text-3xl font-bold',
              highRisk.length > 0 ? 'text-destructive' : 'text-success'
            )}>
              {highRisk.length}
            </p>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            {mediumRisk.length} medium, {lowRisk.length} low risk
          </p>
        </Card>
      </div>

      {highRisk.length > 0 && (
        <Alert className="border-destructive/50 bg-destructive/5">
          <Warning size={18} weight="bold" className="text-destructive" />
          <AlertDescription>
            <p className="font-semibold text-destructive mb-2">Critical Attention Required</p>
            <p className="text-sm">
              {highRisk.length} milestone{highRisk.length !== 1 ? 's are' : ' is'} at high risk: {' '}
              {highRisk.map(m => m.title).join(', ')}
            </p>
          </AlertDescription>
        </Alert>
      )}

      {highRisk.length === 0 && completed === total && total > 0 && (
        <Alert className="border-success/50 bg-success/5">
          <CheckCircle size={18} weight="bold" className="text-success" />
          <AlertDescription>
            <p className="font-semibold text-success mb-2">Project Complete!</p>
            <p className="text-sm">
              All milestones have been successfully completed. Great work team!
            </p>
          </AlertDescription>
        </Alert>
      )}

      {highRisk.length === 0 && completed < total && (
        <Alert className="border-info/50 bg-info/5">
          <Info size={18} weight="bold" className="text-info" />
          <AlertDescription>
            <p className="font-semibold text-info mb-2">Project On Track</p>
            <p className="text-sm">
              No critical risks detected. Continue monitoring team sentiment and engagement.
            </p>
          </AlertDescription>
        </Alert>
      )}
    </div>
  )
}