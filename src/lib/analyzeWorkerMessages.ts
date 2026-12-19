import type { RoleMode, ScoringResult } from './scoring';

export interface AnalyzeWorkerRequest {
  id: number;
  resumeText: string;
  jobPostText: string;
  roleMode: RoleMode;
}

export interface AnalyzeWorkerResponse {
  id: number;
  result?: ScoringResult;
  error?: string;
}
