import { useCallback, useEffect, useRef, useState } from 'react';

function cleanSpeechText(raw) {
  return String(raw || '')
    .replace(/```[\s\S]*?```/g, ' code snippet ')
    .replace(/\$\$([\s\S]*?)\$\$/g, ' $1 ')
    .replace(/\$([^$]+)\$/g, ' $1 ')
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1 over $2')
    .replace(/\\sqrt\{([^}]+)\}/g, 'square root of $1')
    .replace(/\\times/g, ' times ')
    .replace(/\\div/g, ' divided by ')
    .replace(/\\le/g, ' less than or equal to ')
    .replace(/\\ge/g, ' greater than or equal to ')
    .replace(/\\neq/g, ' not equal to ')
    .replace(/\\text\{([^}]+)\}/g, '$1')
    .replace(/[*_`#>]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function useVoiceAssistant() {
  const RecognitionCtor =
    typeof window !== 'undefined'
      ? window.SpeechRecognition || window.webkitSpeechRecognition
      : null;
  const speechSupported = Boolean(RecognitionCtor);
  const ttsSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const recognitionRef = useRef(null);
  const [isListening, setIsListening] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState('');
  const [voiceError, setVoiceError] = useState('');
  const [speakingMessageId, setSpeakingMessageId] = useState(null);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors if already ended
      }
      recognitionRef.current = null;
    }
    setIsListening(false);
    setInterimTranscript('');
  }, []);

  const startListening = useCallback(
    (onFinalTranscript) => {
      setVoiceError('');
      if (!RecognitionCtor) {
        setVoiceError(
          'Voice input is not supported in this browser. Try Google Chrome or Microsoft Edge.'
        );
        return;
      }
      if (isListening) {
        stopListening();
        return;
      }

      try {
        const recognition = new RecognitionCtor();
        recognition.lang = 'en-IN';
        recognition.interimResults = true;
        recognition.continuous = false;

        recognition.onstart = () => {
          setIsListening(true);
          setInterimTranscript('');
        };

        recognition.onresult = (event) => {
          let interim = '';
          let finalText = '';
          for (let i = event.resultIndex; i < event.results.length; i += 1) {
            const transcript = event.results[i][0]?.transcript || '';
            if (event.results[i].isFinal) {
              finalText += `${transcript} `;
            } else {
              interim += transcript;
            }
          }
          setInterimTranscript(interim.trim());
          if (finalText.trim() && onFinalTranscript) {
            onFinalTranscript(finalText.trim());
          }
        };

        recognition.onerror = (event) => {
          const code = event?.error || 'unknown';
          if (code === 'not-allowed' || code === 'service-not-allowed') {
            setVoiceError(
              'Microphone permission was denied. Please allow mic access in your browser site settings.'
            );
          } else if (code === 'audio-capture') {
            setVoiceError('No microphone was found on this device.');
          } else if (code === 'no-speech') {
            setVoiceError('No speech detected. Tap the microphone and speak clearly.');
          } else if (code !== 'aborted') {
            setVoiceError(`Voice recognition error: ${code}. Please try typing or speaking again.`);
          }
          setIsListening(false);
          setInterimTranscript('');
        };

        recognition.onend = () => {
          setIsListening(false);
          setInterimTranscript('');
          recognitionRef.current = null;
        };

        recognitionRef.current = recognition;
        recognition.start();
      } catch {
        setVoiceError('Could not start microphone recording. Check browser permissions.');
        setIsListening(false);
      }
    },
    [RecognitionCtor, isListening, stopListening]
  );

  const stopSpeaking = useCallback(() => {
    if (ttsSupported) {
      window.speechSynthesis.cancel();
    }
    setSpeakingMessageId(null);
  }, [ttsSupported]);

  const speakText = useCallback(
    (messageId, rawText) => {
      setVoiceError('');
      if (!ttsSupported) {
        setVoiceError('Text-to-speech playback is not supported in this browser.');
        return;
      }
      if (speakingMessageId === messageId) {
        stopSpeaking();
        return;
      }
      window.speechSynthesis.cancel();
      const cleaned = cleanSpeechText(rawText);
      if (!cleaned) return;

      const utterance = new SpeechSynthesisUtterance(cleaned);
      utterance.lang = 'en-IN';
      utterance.rate = 0.98;
      utterance.pitch = 1.02;
      utterance.onend = () => setSpeakingMessageId(null);
      utterance.onerror = () => setSpeakingMessageId(null);
      setSpeakingMessageId(messageId);
      window.speechSynthesis.speak(utterance);
    },
    [speakingMessageId, stopSpeaking, ttsSupported]
  );

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // Ignore cleanup errors
        }
      }
      if (ttsSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [ttsSupported]);

  return {
    speechSupported,
    ttsSupported,
    isListening,
    interimTranscript,
    voiceError,
    clearVoiceError: () => setVoiceError(''),
    speakingMessageId,
    startListening,
    stopListening,
    speakText,
    stopSpeaking,
  };
}
