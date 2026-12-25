import test from 'node:test';
import assert from 'node:assert/strict';
import { canTransition } from '../sessionTransitions.ts';

test('rejects premature report', () => {
  assert.equal(canTransition('idle', 'report'), false);
  assert.equal(canTransition('question_asked', 'report'), false);
});
test('allows normal lifecycle', () => {
  const stages = ['idle', 'hardware_check', 'question_asked', 'recording',
    'transcribing', 'analyzing', 'feedback', 'next_question', 'report', 'idle'];
  for (let i = 1; i < stages.length; i++) {
    assert.equal(canTransition(stages[i-1], stages[i]), true);
  }
});
test('permits retry, self-transition and abort', () => {
  assert.equal(canTransition('transcribing', 'recording'), true);
  assert.equal(canTransition('recording', 'recording'), true);
  assert.equal(canTransition('analyzing', 'idle'), true);
});
test('requires transcription before analysis', () => {
  assert.equal(canTransition('recording', 'analyzing'), false);
});
