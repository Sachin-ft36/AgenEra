export interface EvidenceRequestResult {
  success: boolean;
  missing: string[];
}

export const EvidenceEngine = {
  validateTask: (task: any, evidence: any): EvidenceRequestResult => {
    if (!task) return { success: true, missing: [] };

    const missing: string[] = [];
    const taskEvidence = evidence[task.id] || {};

    // If task explicitly defines its requirements, use them exclusively
    if (task.requirements && Array.isArray(task.requirements) && task.requirements.length > 0) {
      task.requirements.forEach((req: any) => {
        if (!taskEvidence[req.id]) {
          missing.push(req.description || `Complete the required activity: ${req.id}`);
        }
      });
      return {
        success: missing.length === 0,
        missing
      };
    }

    // Fallback to legacy type-based validation
    switch (task.type) {
      case 'doc':
      case 'practice':
      case 'system':
        // Docs require user to have stayed on page for at least 3 seconds
        if (!taskEvidence['time_spent_gte_3s']) {
          missing.push("Spend a few seconds reading the content.");
        }
        
        // Strictly require scrolling to the bottom
        if (!taskEvidence['scrolled_to_bottom']) {
          missing.push("Scroll to the very end of the document.");
        }
        
        // If there are inline questions, require ALL to be answered correctly
        const totalQuestions = taskEvidence['total_questions'] || 0;
        if (totalQuestions > 0) {
          const correctQuestionsCount = Object.keys(taskEvidence).filter(k => k.startsWith('q_md_') && taskEvidence[k] === true).length;
          if (correctQuestionsCount < totalQuestions) {
            missing.push(`Answer all interactive questions correctly (${correctQuestionsCount}/${totalQuestions} completed).`);
          }
        }
        break;

      case 'video':
        // Videos require 80% watch time
        const segments = taskEvidence['video_segments_watched'] || [];
        const uniqueSeconds = new Set(segments).size;
        
        // If we don't have duration in task, we might need a workaround or require a specific checkpoint
        // For now, if duration is available in evidence:
        if (taskEvidence['video_duration']) {
          const duration = taskEvidence['video_duration'];
          const watchPercent = (uniqueSeconds / duration) * 100;
          if (watchPercent < 80) {
            missing.push(`Watch at least 80% of the video (Current: ${Math.round(watchPercent)}%).`);
          }
        } else {
          // Fallback if video hasn't loaded duration yet or similar
          if (uniqueSeconds < 10) {
             missing.push("Watch more of the video to continue.");
          }
        }
        break;

      case 'code':
        if (!taskEvidence['code_run']) {
          missing.push("Run your code at least once in the IDE.");
        }
        if (task.hasTests && !taskEvidence['tests_passed']) {
          missing.push("Pass all tests in the IDE.");
        }
        break;

      case 'questions':
      case 'flashcards':
      case 'gate':
        if (!taskEvidence['interaction_completed']) {
          missing.push("Complete all interactive questions/cards.");
        }
        break;
        
      case 'project':
        if (!taskEvidence['project_submitted']) {
          missing.push("Submit your project to continue.");
        }
        break;
        
      default:
        // By default, assume interaction required if unknown type
        if (!taskEvidence['interaction_completed'] && task.type !== 'roadmap') {
          missing.push("Engage with the content to complete this task.");
        }
        break;
    }

    return {
      success: missing.length === 0,
      missing
    };
  }
};
