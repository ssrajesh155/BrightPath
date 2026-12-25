import { sendAiChat } from './aiService';
import { buildClientProgressSummary, getOrCreateStudentKey } from '../utils/studentIdentity';

export const AI_ASSISTANT_ENABLED = true;

export const AI_MODES = [
  {
    id: 'GENERAL',
    label: 'General AI',
    shortDesc: 'Academics, coding, tech, GK & everyday doubts',
  },
  {
    id: 'MATHS',
    label: 'Maths Tutor',
    shortDesc: 'All Class 10 NCERT chapters, steps, formulas & mistake checks',
  },
  {
    id: 'SCIENCE',
    label: 'Science Tutor',
    shortDesc: 'Physics, Chemistry & Biology with equations & 3D links',
  },
];

export const AI_CAPABILITIES_ROADMAP = [
  'Answer student doubts across Maths, Science, coding & general topics in simple English',
  'Give progressive hints before revealing the complete solution',
  'Identify step & calculation mistakes in student attempts',
  'Solve printed or handwritten questions from uploaded JPG/PNG photos',
  'Track weak topics & suggest personalised NCERT revisions',
];

export async function askAiAssistant({
  questionCode,
  studentQuestion,
  mode = 'MATHS',
  hintOnly = false,
  pageContext = '',
  topicSlug = '',
}) {
  return sendAiChat({
    studentKey: getOrCreateStudentKey(),
    message: studentQuestion,
    mode,
    hintOnly,
    pageContext: pageContext || (questionCode ? `Question ${questionCode}` : ''),
    topicSlug,
    clientProgressSummary: buildClientProgressSummary(),
  });
}
