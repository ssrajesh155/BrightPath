import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Atom,
  BookOpen,
  Box,
  Calculator,
  Camera,
  Check,
  Copy,
  Eraser,
  History,
  Lightbulb,
  MessageSquarePlus,
  Mic,
  MicOff,
  RefreshCw,
  Send,
  Sparkles,
  Target,
  Trash2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { FormattedAiMessage } from './FormattedAiMessage';
import {
  clearAiHistory,
  deleteConversation,
  fetchAiHistory,
  fetchAiStatus,
  fetchConversationDetail,
  regenerateAiAnswer,
  sendAiChat,
  sendAiImageQuestion,
  validateImageFileClient,
} from '../../services/aiService';
import { useVoiceAssistant } from '../../hooks/useVoiceAssistant';
import { buildClientProgressSummary, getOrCreateStudentKey } from '../../utils/studentIdentity';

const MODE_OPTIONS = [
  {
    id: 'GENERAL',
    label: 'General AI',
    icon: Sparkles,
    subtitle: 'Academics, coding, tech, GK & everyday doubts',
    starters: [
      'Explain how arrays and loops work in Python with a tiny example',
      'What are good study tips to remember formulas faster?',
      'Why is the sky blue during the day and orange at sunset?',
    ],
  },
  {
    id: 'MATHS',
    label: 'Maths Tutor',
    icon: Calculator,
    subtitle: 'All Class 10 NCERT chapters · steps, formulas & mistake checks',
    starters: [
      "Find the HCF of 135 and 225 using Euclid's division algorithm",
      'Prove step by step that √5 is irrational',
      'Check my working: For x² - 5x + 6 = 0, I got roots x = -2 and x = -3',
    ],
  },
  {
    id: 'SCIENCE',
    label: 'Science Tutor',
    icon: Atom,
    subtitle: 'Physics, Chemistry & Biology · equations & 3D lab links',
    starters: [
      'Why do we balance chemical equations and never change subscripts?',
      'Explain combination vs decomposition reactions with daily-life examples',
      'Why does iron rust and how can we prevent corrosion?',
    ],
  },
];

function formatBytes(bytes) {
  if (!bytes) return '0 KB';
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function AiChatWorkspace({
  compact = false,
  initialMode = 'GENERAL',
  pageContext = '',
  chapterContext = '',
  topicSlug = '',
  onCloseDrawer = null,
}) {
  const studentKey = useMemo(() => getOrCreateStudentKey(), []);
  const [mode, setMode] = useState(initialMode);
  const [hintOnly, setHintOnly] = useState(false);

  const [aiStatus, setAiStatus] = useState(null);
  const [statusError, setStatusError] = useState('');

  const [conversationId, setConversationId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [conversations, setConversations] = useState([]);
  const [smartInsights, setSmartInsights] = useState(null);

  const [inputText, setInputText] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState('');
  const [localPreviews, setLocalPreviews] = useState({});

  const [isSending, setIsSending] = useState(false);
  const [errorBanner, setErrorBanner] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const [sideTab, setSideTab] = useState('history'); // 'history' | 'insights'
  const [mobilePanelOpen, setMobilePanelOpen] = useState(false);

  const fileInputRef = useRef(null);
  const chatEndRef = useRef(null);
  const voice = useVoiceAssistant();

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  const loadStatusAndHistory = useCallback(async () => {
    setStatusError('');
    try {
      const [statusRes, historyRes] = await Promise.all([
        fetchAiStatus().catch((err) => {
          setStatusError(err.message);
          return null;
        }),
        fetchAiHistory(studentKey).catch(() => null),
      ]);
      if (statusRes) {
        setAiStatus(statusRes);
        setStatusError('');
      }
      if (historyRes) {
        setConversations(historyRes.conversations || []);
        setSmartInsights(historyRes.smartInsights || null);
      }
    } catch {
      // Handled per-call above
    }
  }, [studentKey]);

  useEffect(() => {
    loadStatusAndHistory();
  }, [loadStatusAndHistory]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending]);

  useEffect(() => {
    return () => {
      if (imagePreviewUrl) {
        URL.revokeObjectURL(imagePreviewUrl);
      }
    };
  }, [imagePreviewUrl]);

  const activeModeMeta = MODE_OPTIONS.find((m) => m.id === mode) || MODE_OPTIONS[0];

  function handleSelectImage(event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const validationError = validateImageFileClient(file);
    if (validationError) {
      setErrorBanner(validationError);
      return;
    }

    setErrorBanner('');
    if (imagePreviewUrl) {
      URL.revokeObjectURL(imagePreviewUrl);
    }
    setSelectedImage(file);
    setImagePreviewUrl(URL.createObjectURL(file));
  }

  function clearSelectedImage() {
    if (imagePreviewUrl) {
      URL.revokeObjectURL(imagePreviewUrl);
    }
    setSelectedImage(null);
    setImagePreviewUrl('');
  }

  async function handleSend(overridePrompt = null) {
    const promptText = (overridePrompt !== null ? overridePrompt : inputText).trim();
    if (!promptText && !selectedImage) return;
    if (isSending) return;

    setErrorBanner('');
    voice.stopListening();
    setIsSending(true);

    const previewUrlSnapshot = imagePreviewUrl;
    const imageFileSnapshot = selectedImage;
    const optimisticId = `temp-${Date.now()}`;
    const optimisticUser = {
      id: optimisticId,
      role: 'USER',
      content: promptText || 'Solve the question in this uploaded image step by step.',
      mode,
      hasImage: Boolean(imageFileSnapshot),
      localPreviewUrl: previewUrlSnapshot,
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, optimisticUser]);
    if (overridePrompt === null) {
      setInputText('');
    }
    setSelectedImage(null);
    setImagePreviewUrl('');

    try {
      const progressSummary = buildClientProgressSummary();
      const res = imageFileSnapshot
        ? await sendAiImageQuestion({
            file: imageFileSnapshot,
            prompt: promptText,
            conversationId,
            studentKey,
            mode,
            hintOnly,
            pageContext,
            clientProgressSummary: progressSummary,
          })
        : await sendAiChat({
            conversationId,
            studentKey,
            message: promptText,
            mode,
            hintOnly,
            pageContext,
            chapterContext,
            topicSlug,
            clientProgressSummary: progressSummary,
          });

      setConversationId(res.conversationId);
      if (previewUrlSnapshot && res.userMessage?.id) {
        setLocalPreviews((prev) => ({ ...prev, [res.userMessage.id]: previewUrlSnapshot }));
      }
      setMessages((prev) => [
        ...prev.filter((m) => m.id !== optimisticId),
        { ...res.userMessage, localPreviewUrl: previewUrlSnapshot },
        res.assistantMessage,
      ]);
      if (res.smartInsights) {
        setSmartInsights(res.smartInsights);
      }
      fetchAiHistory(studentKey)
        .then((h) => setConversations(h.conversations || []))
        .catch(() => {});
    } catch (err) {
      setMessages((prev) => prev.filter((m) => m.id !== optimisticId));
      setErrorBanner(err.message || 'Could not reach BrightPath AI. Please try again.');
      if (overridePrompt === null && promptText) {
        setInputText(promptText);
      }
    } finally {
      setIsSending(false);
    }
  }

  async function handleRegenerate() {
    if (!conversationId || isSending) return;
    setErrorBanner('');
    setIsSending(true);
    try {
      const res = await regenerateAiAnswer({
        conversationId,
        studentKey,
        mode,
        hintOnly,
        clientProgressSummary: buildClientProgressSummary(),
      });
      setMessages((prev) => [...prev, res.assistantMessage]);
      if (res.smartInsights) {
        setSmartInsights(res.smartInsights);
      }
    } catch (err) {
      setErrorBanner(err.message || 'Could not regenerate the answer.');
    } finally {
      setIsSending(false);
    }
  }

  async function handleLoadConversation(convId) {
    setErrorBanner('');
    try {
      const detail = await fetchConversationDetail(convId, studentKey);
      setConversationId(detail.conversationId);
      setMode(detail.mode || 'GENERAL');
      setMessages(detail.messages || []);
      setMobilePanelOpen(false);
    } catch (err) {
      setErrorBanner(err.message || 'Could not load conversation.');
    }
  }

  function handleNewChat() {
    voice.stopSpeaking();
    setConversationId(null);
    setMessages([]);
    setErrorBanner('');
    clearSelectedImage();
    setMobilePanelOpen(false);
  }

  async function handleDeleteActiveOrItem(targetId) {
    try {
      await deleteConversation(targetId, studentKey);
      setConversations((prev) => prev.filter((c) => c.conversationId !== targetId));
      if (conversationId === targetId) {
        handleNewChat();
      }
      fetchAiHistory(studentKey)
        .then((h) => setSmartInsights(h.smartInsights || null))
        .catch(() => {});
    } catch (err) {
      setErrorBanner(err.message || 'Could not delete conversation.');
    }
  }

  async function handleClearAllConversations() {
    if (!window.confirm('Clear all saved AI conversations for this browser?')) return;
    try {
      await clearAiHistory(studentKey);
      setConversations([]);
      setSmartInsights(null);
      handleNewChat();
    } catch (err) {
      setErrorBanner(err.message || 'Could not clear conversations.');
    }
  }

  async function handleCopyAnswer(msgId, text) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(msgId);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      setErrorBanner('Clipboard permission is not available.');
    }
  }

  function handleMicToggle() {
    voice.startListening((transcript) => {
      setInputText((prev) => (prev ? `${prev.trim()} ${transcript}` : transcript));
    });
  }

  const lastAssistantId = useMemo(() => {
    for (let i = messages.length - 1; i >= 0; i -= 1) {
      if (messages[i].role === 'ASSISTANT') return messages[i].id;
    }
    return null;
  }, [messages]);

  const sidebarContent = (
    <div className="flex h-full flex-col gap-4">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleNewChat}
          className="bp-btn-primary inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold shadow-xs"
        >
          <MessageSquarePlus className="h-4 w-4" />
          New Chat
        </button>
        {conversations.length > 0 && (
          <button
            type="button"
            onClick={handleClearAllConversations}
            title="Clear all history"
            className="inline-flex items-center justify-center rounded-xl border border-[#D1FAE5] bg-white p-2 text-[#64748B] hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
          >
            <Eraser className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* History / Smart Revision Toggle */}
      <div className="grid grid-cols-2 rounded-xl border border-[#D1FAE5] bg-[#ECFDF5]/60 p-1">
        <button
          type="button"
          onClick={() => setSideTab('history')}
          className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-bold transition ${
            sideTab === 'history' ? 'bg-white text-[#0F766E] shadow-xs' : 'text-[#64748B]'
          }`}
        >
          <History className="h-3.5 w-3.5" />
          Chats ({conversations.length})
        </button>
        <button
          type="button"
          onClick={() => setSideTab('insights')}
          className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-bold transition ${
            sideTab === 'insights' ? 'bg-white text-[#0F766E] shadow-xs' : 'text-[#64748B]'
          }`}
        >
          <Target className="h-3.5 w-3.5" />
          Smart Prep
        </button>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto pr-1">
        {sideTab === 'history' ? (
          conversations.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#D1FAE5] bg-[#ECFDF5]/40 p-4 text-center text-xs text-[#64748B]">
              No saved chats yet. Ask a Maths, Science, or general question to begin!
            </div>
          ) : (
            conversations.map((conv) => {
              const active = conv.conversationId === conversationId;
              return (
                <div
                  key={conv.conversationId}
                  className={`group flex items-start justify-between gap-2 rounded-xl border p-2.5 transition ${
                    active
                      ? 'border-[#10B981] bg-[#ECFDF5]'
                      : 'border-[#D1FAE5] bg-white hover:border-[#10B981]/60'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleLoadConversation(conv.conversationId)}
                    className="min-w-0 flex-1 text-left"
                  >
                    <p className="truncate text-xs font-bold text-[#134E4A]">{conv.title}</p>
                    <span className="mt-1 inline-block rounded-md bg-white px-1.5 py-0.5 text-[10px] font-bold text-[#0F766E] border border-[#D1FAE5]">
                      {conv.mode}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteActiveOrItem(conv.conversationId)}
                    title="Delete chat"
                    className="rounded-lg p-1 text-[#64748B] opacity-70 hover:bg-rose-50 hover:text-rose-600 group-hover:opacity-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })
          )
        ) : (
          <div className="space-y-3">
            {smartInsights?.recommendedNext && (
              <div className="rounded-2xl border border-[#10B981]/50 bg-[#ECFDF5] p-3">
                <p className="text-[10px] font-bold tracking-wider text-[#0F766E] uppercase">
                  Recommended Next
                </p>
                <p className="mt-1 text-xs font-extrabold text-[#134E4A]">
                  {smartInsights.recommendedNext.title}
                </p>
                <p className="mt-1 text-[11px] text-[#64748B]">
                  {smartInsights.recommendedNext.reason}
                </p>
                <Link
                  to={smartInsights.recommendedNext.route}
                  onClick={() => onCloseDrawer?.()}
                  className="mt-2 inline-flex items-center gap-1 rounded-lg bg-[#0F766E] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#134E4A]"
                >
                  <Box className="h-3 w-3" />
                  {smartInsights.recommendedNext.ctaLabel}
                </Link>
              </div>
            )}

            {smartInsights?.weakTopics?.length > 0 && (
              <div className="rounded-2xl border border-[#D1FAE5] bg-white p-3">
                <p className="text-[10px] font-bold tracking-wider text-[#0F766E] uppercase">
                  Focus Topics
                </p>
                <div className="mt-2 space-y-2">
                  {smartInsights.weakTopics.slice(0, 4).map((wt, i) => (
                    <div key={i} className="rounded-xl bg-[#ECFDF5]/60 p-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#134E4A]">{wt.topicName}</span>
                        <span className="rounded-full bg-white px-1.5 py-0.5 text-[10px] font-bold text-[#0F766E] border border-[#D1FAE5]">
                          {wt.subject}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#64748B]">{wt.reason}</p>
                      <button
                        type="button"
                        onClick={() => {
                          setMode(wt.subject === 'Science' ? 'SCIENCE' : 'MATHS');
                          setInputText(`Give me a quick revision summary and 1 practice question on ${wt.topicName}`);
                        }}
                        className="mt-1.5 text-[11px] font-bold text-[#0F766E] hover:underline"
                      >
                        Revise with AI →
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {smartInsights?.recentlyAsked?.length > 0 && (
              <div className="rounded-2xl border border-[#D1FAE5] bg-white p-3">
                <p className="text-[10px] font-bold tracking-wider text-[#0F766E] uppercase">
                  Recently Asked
                </p>
                <div className="mt-2 space-y-1.5">
                  {smartInsights.recentlyAsked.slice(0, 4).map((rq, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleLoadConversation(rq.conversationId)}
                      className="block w-full truncate rounded-lg border border-[#D1FAE5]/70 px-2 py-1.5 text-left text-[11px] font-medium text-[#134E4A] hover:bg-[#ECFDF5]"
                    >
                      {rq.questionPreview}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div
      className={`flex h-full overflow-hidden rounded-3xl border border-[#D1FAE5] bg-white shadow-sm ${
        compact ? 'flex-col' : 'min-h-[calc(100vh-11rem)] flex-col lg:flex-row'
      }`}
    >
      {/* Desktop Full-Page Left Sidebar */}
      {!compact && (
        <aside className="hidden w-72 shrink-0 border-r border-[#D1FAE5] bg-[#ECFDF5]/35 p-4 lg:flex lg:flex-col">
          {sidebarContent}
        </aside>
      )}

      {/* Main Chat Column */}
      <div className="flex min-w-0 flex-1 flex-col bg-white">
        {/* Top Mode Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D1FAE5] bg-[#ECFDF5]/50 px-4 py-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {MODE_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              const active = mode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setMode(opt.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                    active
                      ? 'bg-[#0F766E] text-white shadow-xs'
                      : 'border border-[#D1FAE5] bg-white text-[#134E4A] hover:bg-[#ECFDF5]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            {mode !== 'GENERAL' && (
              <button
                type="button"
                onClick={() => setHintOnly((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition ${
                  hintOnly
                    ? 'border-amber-300 bg-amber-50 text-amber-800'
                    : 'border-[#D1FAE5] bg-white text-[#64748B] hover:text-[#134E4A]'
                }`}
                title="Give hints before revealing the full answer"
              >
                <Lightbulb className="h-3.5 w-3.5" />
                Hints First: {hintOnly ? 'ON' : 'OFF'}
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobilePanelOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 rounded-xl border border-[#D1FAE5] bg-white px-2.5 py-1.5 text-xs font-bold text-[#0F766E] ${
                compact ? '' : 'lg:hidden'
              }`}
            >
              <History className="h-3.5 w-3.5" />
              {mobilePanelOpen ? 'Back to Chat' : 'History & Prep'}
            </button>

            {conversationId && (
              <button
                type="button"
                onClick={() => handleDeleteActiveOrItem(conversationId)}
                title="Clear current conversation"
                className="inline-flex items-center gap-1 rounded-xl border border-[#D1FAE5] bg-white px-2.5 py-1.5 text-xs font-bold text-[#64748B] hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Clear</span>
              </button>
            )}
          </div>
        </div>

        {/* Context / Status Strip */}
        {(pageContext || statusError || (aiStatus && !aiStatus.configured)) && (
          <div className="space-y-1.5 border-b border-[#D1FAE5] bg-white px-4 py-2">
            {pageContext && (
              <div className="flex items-center justify-between gap-2 text-xs text-[#0F766E]">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <BookOpen className="h-3.5 w-3.5" />
                  Context: {pageContext}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    handleSend(
                      `Explain "${pageContext}" in very simple words with a step-by-step example.`
                    )
                  }
                  className="rounded-lg bg-[#ECFDF5] px-2.5 py-1 font-bold text-[#0F766E] hover:bg-[#D1FAE5]/60"
                >
                  Ask About This Page
                </button>
              </div>
            )}

            {statusError && (
              <div className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-900">
                <AlertCircle className="h-4 w-4 shrink-0 text-amber-600" />
                <span>{statusError}</span>
              </div>
            )}

            {aiStatus && !aiStatus.configured && (
              <div className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-900">
                <AlertCircle className="h-4 w-4 shrink-0 text-amber-600" />
                <span>{aiStatus.setupMessage}</span>
              </div>
            )}
          </div>
        )}

        {/* Mobile / Compact History & Smart Prep Drawer */}
        {mobilePanelOpen ? (
          <div className="flex-1 overflow-y-auto bg-[#ECFDF5]/25 p-4">{sidebarContent}</div>
        ) : (
          <>
            {/* Message Thread */}
            <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
              {messages.length === 0 ? (
                <div className="mx-auto max-w-xl py-4 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ECFDF5] text-[#0F766E] border border-[#D1FAE5]">
                    <activeModeMeta.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-3 font-display text-lg font-extrabold text-[#134E4A]">
                    BrightPath {activeModeMeta.label}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#64748B]">
                    {activeModeMeta.subtitle}. Type a question, speak using your mic, or upload a textbook / handwritten photo!
                  </p>

                  <div className="mt-5 grid grid-cols-1 gap-2 text-left">
                    {activeModeMeta.starters.map((starter, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSend(starter)}
                        className="rounded-2xl border border-[#D1FAE5] bg-[#ECFDF5]/45 px-4 py-2.5 text-xs font-semibold text-[#134E4A] transition hover:border-[#10B981] hover:bg-[#ECFDF5]"
                      >
                        “{starter}”
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((msg) => {
                  const isUser = msg.role === 'USER';
                  const previewUrl = msg.localPreviewUrl || localPreviews[msg.id];
                  const isLatestAssistant = !isUser && msg.id === lastAssistantId;
                  const isSpeaking = voice.speakingMessageId === msg.id;

                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[92%] sm:max-w-[82%] rounded-2xl px-4 py-3 shadow-2xs ${
                          isUser
                            ? 'bg-[#0F766E] text-white'
                            : 'border border-[#D1FAE5] bg-[#ECFDF5]/45 text-[#134E4A]'
                        }`}
                      >
                        {previewUrl && (
                          <img
                            src={previewUrl}
                            alt="Uploaded question"
                            className="mb-2.5 max-h-52 rounded-xl border border-white/25 object-contain bg-white"
                          />
                        )}
                        {!previewUrl && msg.hasImage && (
                          <div className="mb-2 inline-flex items-center gap-1 rounded-lg bg-white/15 px-2 py-0.5 text-[11px] font-semibold">
                            <Camera className="h-3 w-3" />
                            Image attached ({msg.imageMimeType || 'image'})
                          </div>
                        )}

                        {isUser ? (
                          <p className="whitespace-pre-wrap text-sm leading-relaxed">{msg.content}</p>
                        ) : (
                          <FormattedAiMessage content={msg.content} />
                        )}

                        {/* Linked BrightPath 3D Module CTA */}
                        {!isUser && msg.suggestedVisualRoute && (
                          <div className="mt-3 pt-2.5 border-t border-[#D1FAE5]">
                            <Link
                              to={msg.suggestedVisualRoute}
                              onClick={() => onCloseDrawer?.()}
                              className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-[#0F766E] border border-[#D1FAE5] shadow-2xs hover:border-[#10B981] hover:bg-[#ECFDF5]"
                            >
                              <Box className="h-3.5 w-3.5" />
                              {msg.suggestedVisualLabel || 'Open Interactive 3D Model'}
                            </Link>
                          </div>
                        )}
                      </div>

                      {/* Assistant Action Bar */}
                      {!isUser && (
                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5 px-1">
                          <button
                            type="button"
                            onClick={() => handleCopyAnswer(msg.id, msg.content)}
                            className="inline-flex items-center gap-1 rounded-lg border border-[#D1FAE5] bg-white px-2 py-1 text-[11px] font-semibold text-[#64748B] hover:text-[#0F766E]"
                          >
                            {copiedId === msg.id ? (
                              <>
                                <Check className="h-3 w-3 text-[#10B981]" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                Copy
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => voice.speakText(msg.id, msg.content)}
                            className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-semibold ${
                              isSpeaking
                                ? 'border-[#10B981] bg-[#ECFDF5] text-[#0F766E]'
                                : 'border-[#D1FAE5] bg-white text-[#64748B] hover:text-[#0F766E]'
                            }`}
                          >
                            {isSpeaking ? (
                              <>
                                <VolumeX className="h-3 w-3" />
                                Stop Audio
                              </>
                            ) : (
                              <>
                                <Volume2 className="h-3 w-3" />
                                Listen
                              </>
                            )}
                          </button>

                          {isLatestAssistant && (
                            <button
                              type="button"
                              onClick={handleRegenerate}
                              disabled={isSending}
                              className="inline-flex items-center gap-1 rounded-lg border border-[#D1FAE5] bg-white px-2 py-1 text-[11px] font-semibold text-[#64748B] hover:text-[#0F766E] disabled:opacity-50"
                            >
                              <RefreshCw className="h-3 w-3" />
                              Regenerate
                            </button>
                          )}

                          {msg.detectedTopic && (
                            <span className="text-[10px] font-semibold text-[#64748B] ml-1">
                              {msg.detectedTopic}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })
              )}

              {/* Typing / Loading Animation */}
              {isSending && (
                <div className="flex items-start">
                  <div className="inline-flex items-center gap-2 rounded-2xl border border-[#D1FAE5] bg-[#ECFDF5] px-4 py-3 text-xs font-semibold text-[#0F766E]">
                    <span className="flex gap-1">
                      <span className="h-2 w-2 animate-bounce rounded-full bg-[#10B981] [animation-delay:-0.3s]" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-[#10B981] [animation-delay:-0.15s]" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-[#10B981]" />
                    </span>
                    Preparing step-by-step explanation…
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Error & Voice Permission Banners */}
            {(errorBanner || voice.voiceError) && (
              <div className="mx-4 mb-2 flex items-center justify-between gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-800">
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
                  <span>{errorBanner || voice.voiceError}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setErrorBanner('');
                    voice.clearVoiceError();
                  }}
                  className="rounded p-0.5 hover:bg-rose-100"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {/* Selected Image Preview */}
            {selectedImage && (
              <div className="mx-4 mb-2 flex items-center justify-between gap-3 rounded-2xl border border-[#D1FAE5] bg-[#ECFDF5] p-2.5">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={imagePreviewUrl}
                    alt="Selected question preview"
                    className="h-12 w-12 rounded-xl border border-[#D1FAE5] bg-white object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-[#134E4A]">{selectedImage.name}</p>
                    <p className="text-[11px] text-[#64748B]">
                      {formatBytes(selectedImage.size)} · Ready to read & solve
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={clearSelectedImage}
                  className="rounded-lg p-1.5 text-[#64748B] hover:bg-white hover:text-rose-600"
                  title="Remove image"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* Live Voice Interim Strip */}
            {voice.isListening && (
              <div className="mx-4 mb-2 flex items-center justify-between rounded-xl border border-[#10B981] bg-[#ECFDF5] px-3 py-2 text-xs font-semibold text-[#0F766E]">
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 animate-ping rounded-full bg-rose-500" />
                  Listening… {voice.interimTranscript || 'Speak your question clearly'}
                </span>
                <button
                  type="button"
                  onClick={voice.stopListening}
                  className="rounded-lg bg-white px-2 py-0.5 text-[11px] font-bold text-rose-600 border border-rose-200"
                >
                  Stop
                </button>
              </div>
            )}

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="border-t border-[#D1FAE5] bg-white p-3 sm:p-4"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/jpg,image/png"
                onChange={handleSelectImage}
                className="hidden"
              />

              <div className="flex items-end gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  title="Upload JPG/PNG photo of Maths/Science question"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D1FAE5] bg-[#ECFDF5]/60 text-[#0F766E] transition hover:border-[#10B981] hover:bg-[#ECFDF5]"
                >
                  <Camera className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={handleMicToggle}
                  title={voice.isListening ? 'Stop recording' : 'Ask using microphone'}
                  className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition ${
                    voice.isListening
                      ? 'border-rose-300 bg-rose-50 text-rose-600 animate-pulse'
                      : 'border-[#D1FAE5] bg-[#ECFDF5]/60 text-[#0F766E] hover:border-[#10B981] hover:bg-[#ECFDF5]'
                  }`}
                >
                  {voice.isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                </button>

                <textarea
                  rows={1}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder={
                    selectedImage
                      ? 'Optional note (e.g. "Solve Q3" or "Check my steps")…'
                      : mode === 'MATHS'
                        ? 'Ask any Class 10 Maths doubt, formula, or share your steps…'
                        : mode === 'SCIENCE'
                          ? 'Ask any Class 10 Science concept, chemical equation, or diagram…'
                          : 'Ask anything — Maths, Science, coding, tech, or general study help…'
                  }
                  className="max-h-32 min-h-[2.5rem] flex-1 resize-y rounded-xl border border-[#D1FAE5] bg-white px-3.5 py-2 text-sm text-[#134E4A] placeholder:text-[#64748B] focus:border-[#0F766E] focus:outline-none"
                />

                <button
                  type="submit"
                  disabled={isSending || (!inputText.trim() && !selectedImage)}
                  className="bp-btn-primary inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 text-xs font-bold shadow-xs disabled:opacity-45"
                >
                  <Send className="h-4 w-4" />
                  <span className="hidden sm:inline">Ask AI</span>
                </button>
              </div>
              <p className="mt-1.5 text-[10px] text-[#64748B]">
                Supports JPG/PNG photos (up to 5 MB), voice questions, and KaTeX maths formatting.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
