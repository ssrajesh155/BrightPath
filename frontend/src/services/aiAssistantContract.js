/**
 * Future AI Doubt-Solving module interface.
 * Intentionally unimplemented until core chapter content is verified
 * and a backend AI provider is approved.
 */
export const AI_ASSISTANT_ENABLED = false;

export const AI_CAPABILITIES_ROADMAP = [
  'Answer student doubts in simple English',
  'Give progressive hints without spoiling the final answer',
  'Identify step mistakes in student practice attempts',
  'Generate extra practice questions on weak concepts',
];

export async function askAiAssistant(/* { questionCode, studentQuestion } */) {
  throw new Error('AI Doubt Solving is not enabled yet. Planned for a future release.');
}
