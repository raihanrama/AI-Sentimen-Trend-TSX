
export enum Sentiment {
  Positive = 'Positive',
  Negative = 'Negative',
  Neutral = 'Neutral',
  Unknown = 'Unknown'
}

export interface AnalysisResult {
  summary: string;
  sentiment: Sentiment;
}
