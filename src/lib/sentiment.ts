import type { Communication, SentimentAnalysis, SentimentScore } from './types'

export async function analyzeSentiment(text: string): Promise<{ sentiment: SentimentScore; confidence: number }> {
  const prompt = spark.llmPrompt`Analyze the sentiment of the following text message from a project team communication. 

Text: "${text}"

Classify the sentiment as one of: positive, negative, neutral, or mixed.
Provide a confidence score between 0 and 1.

Return ONLY a JSON object with this exact format (no other text):
{
  "sentiment": "positive" | "negative" | "neutral" | "mixed",
  "confidence": 0.85
}`

  try {
    const result = await spark.llm(prompt, 'gpt-4o-mini', true)
    const parsed = JSON.parse(result)
    return {
      sentiment: parsed.sentiment || 'neutral',
      confidence: parsed.confidence || 0.5
    }
  } catch {
    return { sentiment: 'neutral', confidence: 0.5 }
  }
}

export function calculateOverallSentiment(communications: Communication[]): SentimentAnalysis {
  if (communications.length === 0) {
    return {
      overall: 'neutral',
      confidence: 0,
      positive: 0,
      negative: 0,
      neutral: 0,
      mixed: 0,
      trend: 'stable'
    }
  }

  const sentimentCounts = {
    positive: 0,
    negative: 0,
    neutral: 0,
    mixed: 0
  }

  let totalConfidence = 0

  communications.forEach(comm => {
    if (comm.sentiment) {
      sentimentCounts[comm.sentiment]++
      totalConfidence += comm.sentimentConfidence || 0.5
    }
  })

  const total = communications.length
  const percentages = {
    positive: (sentimentCounts.positive / total) * 100,
    negative: (sentimentCounts.negative / total) * 100,
    neutral: (sentimentCounts.neutral / total) * 100,
    mixed: (sentimentCounts.mixed / total) * 100
  }

  let overall: SentimentScore = 'neutral'
  const maxPercentage = Math.max(...Object.values(percentages))
  
  if (percentages.positive === maxPercentage) overall = 'positive'
  else if (percentages.negative === maxPercentage) overall = 'negative'
  else if (percentages.mixed === maxPercentage) overall = 'mixed'
  else overall = 'neutral'

  const recentComms = communications.slice(-5)
  const olderComms = communications.slice(-10, -5)
  
  const recentPositive = recentComms.filter(c => c.sentiment === 'positive').length
  const olderPositive = olderComms.filter(c => c.sentiment === 'positive').length
  
  let trend: 'improving' | 'declining' | 'stable' = 'stable'
  if (recentPositive > olderPositive + 1) trend = 'improving'
  else if (recentPositive < olderPositive - 1) trend = 'declining'

  return {
    overall,
    confidence: totalConfidence / total,
    positive: percentages.positive,
    negative: percentages.negative,
    neutral: percentages.neutral,
    mixed: percentages.mixed,
    trend
  }
}

export function calculateRiskScore(milestone: { status: string; progress: number }, sentimentAnalysis: SentimentAnalysis): number {
  let risk = 0

  if (milestone.status === 'at-risk') risk += 40
  else if (milestone.status === 'in-progress' && milestone.progress < 30) risk += 20

  if (sentimentAnalysis.negative > 40) risk += 30
  else if (sentimentAnalysis.negative > 25) risk += 15

  if (sentimentAnalysis.positive < 20) risk += 10

  if (sentimentAnalysis.trend === 'declining') risk += 20

  return Math.min(risk, 100)
}