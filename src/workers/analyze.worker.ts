import { analyzeMatch } from '@/lib/scoring';
import type { AnalyzeWorkerRequest, AnalyzeWorkerResponse } from '@/lib/analyzeWorkerMessages';

// Minimal worker scope typing so this file compiles with the app's DOM lib.
const workerScope = self as unknown as {
  onmessage: ((event: MessageEvent<AnalyzeWorkerRequest>) => void) | null;
  postMessage: (message: AnalyzeWorkerResponse) => void;
};

workerScope.onmessage = event => {
  const { id, resumeText, jobPostText, roleMode } = event.data;

  try {
    const result = analyzeMatch(resumeText, jobPostText, roleMode);
    workerScope.postMessage({ id, result });
  } catch (error) {
    workerScope.postMessage({
      id,
      error: error instanceof Error ? error.message : 'Analysis failed',
    });
  }
};
