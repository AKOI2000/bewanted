"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};
const getSpeechSupport = () =>
  typeof window !== "undefined" && "speechSynthesis" in window;
const getServerSpeechSupport = () => false;

/**
 * Client-side voice narrator hook.
 * Currently powered by the browser's Web Speech API (zero backend / zero cost).
 * Designed so pre-recorded static MP3 tracks can be dropped in later via an audioUrl param.
 */
export function useNarrator() {
  const isSupported = useSyncExternalStore(
    emptySubscribe,
    getSpeechSupport,
    getServerSpeechSupport
  );
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stop = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  const speak = useCallback(
    (text) => {
      if (
        isMuted ||
        !text ||
        typeof window === "undefined" ||
        !("speechSynthesis" in window)
      ) {
        return;
      }

      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.98;
      utterance.pitch = 0.92;

      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find(
          (v) =>
            v.lang.startsWith("en") &&
            /natural|google|david|daniel|mark|alex/i.test(v.name)
        ) || voices.find((v) => v.lang.startsWith("en"));

      if (preferred) {
        utterance.voice = preferred;
      }

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    },
    [isMuted]
  );

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (next && typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
      }
      return next;
    });
  }, []);

  return {
    isSupported,
    isSpeaking,
    isMuted,
    speak,
    stop,
    toggleMute,
  };
}
