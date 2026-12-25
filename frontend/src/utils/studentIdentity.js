const STUDENT_KEY_STORAGE = 'brightpath_student_key_v1';
const PROGRESS_STORAGE_KEY = 'brightpath_progress_v1';

export function getOrCreateStudentKey() {
  try {
    const existing = localStorage.getItem(STUDENT_KEY_STORAGE);
    if (existing && existing.trim()) {
      return existing.trim();
    }
    const randomPart =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID().slice(0, 12)
        : Math.random().toString(36).slice(2, 12);
    const created = `bp_student_${randomPart}`;
    localStorage.setItem(STUDENT_KEY_STORAGE, created);
    return created;
  } catch {
    return 'bp_student_guest';
  }
}

export function buildClientProgressSummary() {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return '';
    const parsed = JSON.parse(raw);
    const completedTopics = Object.keys(parsed.topics || {});
    const completedQuestions = Object.keys(parsed.questions || {});
    const attempts = parsed.attempts || {};
    const struggled = Object.entries(attempts)
      .filter(([, entry]) => entry && (!entry.correct || entry.count > 1))
      .map(([code]) => code)
      .slice(0, 6);

    const parts = [];
    if (completedTopics.length > 0) {
      parts.push(`Completed ${completedTopics.length} topic(s): ${completedTopics.slice(0, 5).join(', ')}`);
    }
    if (completedQuestions.length > 0) {
      parts.push(`Solved ${completedQuestions.length} NCERT question(s)`);
    }
    if (struggled.length > 0) {
      parts.push(`Questions needing practice review: ${struggled.join(', ')}`);
    }
    return parts.join('. ');
  } catch {
    return '';
  }
}
