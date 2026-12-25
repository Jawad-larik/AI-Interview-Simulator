import type { SessionStage } from '../types';

/**
 * 9-STAGE FINITE STATE MACHINE (FSM) TRANSITION GRAPH
 * Explicit valid state transition matrix. Any transition not defined here is strictly rejected.
 */
export const ALLOWED_TRANSITIONS: Record<SessionStage, SessionStage[]> = {
  idle: ['hardware_check', 'question_asked', 'idle'],
  hardware_check: ['question_asked', 'idle'],
  question_asked: ['recording', 'idle'],
  recording: ['transcribing', 'idle'],
  transcribing: ['analyzing', 'recording', 'idle'], // 'recording' permitted for audio retry
  analyzing: ['feedback', 'idle'],
  feedback: ['next_question', 'report', 'idle'],
  next_question: ['question_asked', 'report', 'idle'],
  report: ['idle'],
};

export function canTransition(current: SessionStage, target: SessionStage): boolean {
  return current === target || (ALLOWED_TRANSITIONS[current] || []).includes(target);
}
