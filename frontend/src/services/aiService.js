const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

export const MAX_AI_IMAGE_BYTES = 5 * 1024 * 1024;
export const ALLOWED_AI_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png'];

export class AiApiError extends Error {
  constructor(message, { status = 500, code = 'AI_ERROR', retryAfterSeconds = null } = {}) {
    super(message);
    this.name = 'AiApiError';
    this.status = status;
    this.code = code;
    this.retryAfterSeconds = retryAfterSeconds;
  }
}

async function parseErrorResponse(response) {
  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }
  const message =
    payload?.error ||
    payload?.message ||
    (response.status === 413
      ? 'Image exceeds the 5 MB limit. Please upload a smaller JPG or PNG.'
      : response.status === 429
        ? 'Too many requests in a short time. Please wait a few seconds and try again.'
        : `Request failed (${response.status}). Please try again.`);

  throw new AiApiError(message, {
    status: response.status,
    code: payload?.code || 'HTTP_ERROR',
    retryAfterSeconds: payload?.retryAfterSeconds || null,
  });
}

async function requestJson(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      ...options,
    });
  } catch {
    throw new AiApiError(
      'Cannot reach the BrightPath Spring Boot backend right now. Make sure the backend server is running on port 8080 (or configure VITE_API_BASE_URL).',
      { status: 0, code: 'BACKEND_UNREACHABLE' }
    );
  }

  if (!response.ok) {
    await parseErrorResponse(response);
  }
  return response.json();
}

export function validateImageFileClient(file) {
  if (!file) {
    return 'Please select an image file.';
  }
  const mime = (file.type || '').toLowerCase();
  const extOk = /\.(jpe?g|png)$/i.test(file.name || '');
  if (!ALLOWED_AI_IMAGE_TYPES.includes(mime) && !extOk) {
    return 'Only JPG, JPEG, and PNG images are allowed.';
  }
  if (file.size <= 0) {
    return 'The selected image file is empty.';
  }
  if (file.size > MAX_AI_IMAGE_BYTES) {
    return 'Image is larger than 5 MB. Please choose a smaller photo.';
  }
  return null;
}

export function fetchAiStatus() {
  return requestJson('/ai/status', { method: 'GET' });
}

export function sendAiChat(payload) {
  return requestJson('/ai/chat', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function sendAiImageQuestion({
  file,
  prompt,
  conversationId,
  studentKey,
  mode = 'MATHS',
  hintOnly = false,
  pageContext = '',
  clientProgressSummary = '',
}) {
  const clientError = validateImageFileClient(file);
  if (clientError) {
    throw new AiApiError(clientError, { status: 400, code: 'CLIENT_IMAGE_VALIDATION' });
  }

  const formData = new FormData();
  formData.append('file', file);
  formData.append('studentKey', studentKey);
  formData.append('mode', mode);
  formData.append('hintOnly', String(Boolean(hintOnly)));
  if (prompt) formData.append('prompt', prompt);
  if (conversationId) formData.append('conversationId', conversationId);
  if (pageContext) formData.append('pageContext', pageContext);
  if (clientProgressSummary) formData.append('clientProgressSummary', clientProgressSummary);

  let response;
  try {
    response = await fetch(`${API_BASE}/ai/image-question`, {
      method: 'POST',
      body: formData,
    });
  } catch {
    throw new AiApiError(
      'Cannot reach the BrightPath Spring Boot backend to upload the image. Please ensure the backend is running.',
      { status: 0, code: 'BACKEND_UNREACHABLE' }
    );
  }

  if (!response.ok) {
    await parseErrorResponse(response);
  }
  return response.json();
}

export function regenerateAiAnswer(payload) {
  return requestJson('/ai/regenerate', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function fetchAiHistory(studentKey) {
  return requestJson(`/ai/history?studentKey=${encodeURIComponent(studentKey)}`, { method: 'GET' });
}

export function fetchConversationDetail(conversationId, studentKey) {
  return requestJson(
    `/ai/history/${encodeURIComponent(conversationId)}?studentKey=${encodeURIComponent(studentKey)}`,
    { method: 'GET' }
  );
}

export function deleteConversation(conversationId, studentKey) {
  return requestJson(
    `/ai/history/${encodeURIComponent(conversationId)}?studentKey=${encodeURIComponent(studentKey)}`,
    { method: 'DELETE' }
  );
}

export function clearAiHistory(studentKey) {
  return requestJson(`/ai/history?studentKey=${encodeURIComponent(studentKey)}`, {
    method: 'DELETE',
  });
}

export function fetchSmartInsights(studentKey) {
  return requestJson(`/ai/insights?studentKey=${encodeURIComponent(studentKey)}`, {
    method: 'GET',
  });
}
