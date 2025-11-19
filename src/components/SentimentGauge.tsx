import { Card } from '@/components/ui/card'
import { TrendUp, TrendDown, Minus } from '@phosphor-icons/react'
import type { SentimentAnalysis } from '@/lib/types'
import { cn } from '@/lib/utils'

interface SentimentGaugeProps {
  analysis: SentimentAnalysis
  className?: string
}

export function SentimentGauge({ analysis, className }: SentimentGaugeProps) {
  const sentimentColor = {
    positive: 'text-success',
    negative: 'text-destructive',
    neutral: 'text-muted-foreground',
    mixed: 'text-warning'
  }

  const trendIcon = {
    improving: TrendUp,
    declining: TrendDown,
    stable: Minus
  }

  const trendColor = {
    improving: 'text-success',
    declining: 'text-destructive',
    stable: 'text-muted-foreground'
  }

  const TrendIcon = trendIcon[analysis.trend]

  return (
    <Card className={cn('p-6', className)}>
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-1">
            Overall Sentiment
          </h3>
          <p className={cn('text-3xl font-bold capitalize', sentimentColor[analysis.overall])}>
            {analysis.overall}
          </p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted">
          <TrendIcon size={16} weight="bold" className={trendColor[analysis.trend]} />
          <span className={cn('text-sm font-medium capitalize', trendColor[analysis.trend])}>
            {analysis.trend}
          </span>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <div className="flex items-center justify-between text-sm mb-1.5">
            <span className="text-muted-foreground">Positive</span>
            <span className="font-semibold text-success">{Math.round(analysis.positive)}%</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-success transition-all"
              style={{ width: `${analysis.positive}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-sm mb-1.5">
            <span className="text-muted-foreground">Neutral</span>
            <span className="font-semibold">{Math.round(analysis.neutral)}%</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-muted-foreground transition-all"
              style={{ width: `${analysis.neutral}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-sm mb-1.5">
            <span className="text-muted-foreground">Negative</span>
            <span className="font-semibold text-destructive">{Math.round(analysis.negative)}%</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-destructive transition-all"
              style={{ width: `${analysis.negative}%` }}
            />
          </div>
        </div>

        {analysis.mixed > 0 && (
          <div>
            <div className="flex items-center justify-between text-sm mb-1.5">
              <span className="text-muted-foreground">Mixed</span>
              <span className="font-semibold text-warning">{Math.round(analysis.mixed)}%</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-warning transition-all"
                style={{ width: `${analysis.mixed}%` }}
              />
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 pt-4 border-t">
        <p className="text-xs text-muted-foreground">
          Confidence Score: {Math.round(analysis.confidence * 100)}%
        </p>
      </div>
    </Card>
  )
}