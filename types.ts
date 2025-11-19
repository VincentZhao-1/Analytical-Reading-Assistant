
export enum AnalysisStatus {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR',
}

export interface AnalysisResult {
  content: string;
  timestamp: number;
}

export type InputType = 'text' | 'pdf';

export interface AnalysisRequest {
  type: InputType;
  content: string; // Text content or Base64 string for PDF
  mimeType?: string;
}

export interface UserProfile {
  name: string;
  role: string;
  researchInterests: string;
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  title: string; // First few words or filename
  result: string;
}
