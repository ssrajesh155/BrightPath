import { useCallback, useEffect, useRef, useState } from 'react';

const SPEED_OPTIONS = [0.5, 1, 1.5, 2];

/**
 * Deterministic step-by-step animation timeline controller.
 * Keeps written calculation, explanation text, and 3D scene synced to currentStep.
 */
export function useStepTimeline(totalSteps, { baseDurationMs = 2600, onComplete } = {}) {
  const safeTotal = Math.max(1, totalSteps);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [hasStarted, setHasStarted] = useState(false);
  const timerRef = useRef(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  // Reset timeline whenever question/step count changes
  useEffect(() => {
    clearTimer();
    setCurrentStep(0);
    setIsPlaying(false);
    setHasStarted(false);
  }, [totalSteps, clearTimer]);

  useEffect(() => {
    if (!isPlaying) {
      clearTimer();
      return;
    }

    if (currentStep >= safeTotal - 1) {
      setIsPlaying(false);
      onComplete?.();
      return;
    }

    const delay = Math.round(baseDurationMs / speed);
    timerRef.current = setTimeout(() => {
      setCurrentStep((prev) => {
        const next = Math.min(prev + 1, safeTotal - 1);
        if (next === safeTotal - 1) {
          setIsPlaying(false);
          onComplete?.();
        }
        return next;
      });
    }, delay);

    return clearTimer;
  }, [isPlaying, currentStep, safeTotal, baseDurationMs, speed, clearTimer, onComplete]);

  const start = useCallback(() => {
    setHasStarted(true);
    if (currentStep >= safeTotal - 1) {
      setCurrentStep(0);
    }
    setIsPlaying(true);
  }, [currentStep, safeTotal]);

  const pause = useCallback(() => setIsPlaying(false), []);

  const resume = useCallback(() => {
    setHasStarted(true);
    if (currentStep < safeTotal - 1) {
      setIsPlaying(true);
    }
  }, [currentStep, safeTotal]);

  const replay = useCallback(() => {
    clearTimer();
    setHasStarted(true);
    setCurrentStep(0);
    setIsPlaying(true);
  }, [clearTimer]);

  const reset = useCallback(() => {
    clearTimer();
    setHasStarted(false);
    setIsPlaying(false);
    setCurrentStep(0);
  }, [clearTimer]);

  const nextStep = useCallback(() => {
    setIsPlaying(false);
    setHasStarted(true);
    setCurrentStep((prev) => {
      const next = Math.min(prev + 1, safeTotal - 1);
      if (next === safeTotal - 1) onComplete?.();
      return next;
    });
  }, [safeTotal, onComplete]);

  const prevStep = useCallback(() => {
    setIsPlaying(false);
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  }, []);

  const goToStep = useCallback(
    (index) => {
      setIsPlaying(false);
      setHasStarted(true);
      const clamped = Math.max(0, Math.min(index, safeTotal - 1));
      setCurrentStep(clamped);
      if (clamped === safeTotal - 1) onComplete?.();
    },
    [safeTotal, onComplete]
  );

  return {
    currentStep,
    totalSteps: safeTotal,
    isPlaying,
    hasStarted,
    isComplete: currentStep >= safeTotal - 1,
    speed,
    speedOptions: SPEED_OPTIONS,
    setSpeed,
    start,
    pause,
    resume,
    replay,
    reset,
    nextStep,
    prevStep,
    goToStep,
  };
}
