import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useLanguage } from "./useLanguage";

interface VoiceOverContextType {
  isVoiceOverEnabled: boolean;
  toggleVoiceOver: () => void;
  speak: (text: string) => void;
  stop: () => void;
}

const VoiceOverContext = createContext<VoiceOverContextType>({
  isVoiceOverEnabled: false,
  toggleVoiceOver: () => {},
  speak: () => {},
  stop: () => {},
});

export function VoiceOverProvider({ children }: { children: React.ReactNode }) {
  const [isVoiceOverEnabled, setIsVoiceOverEnabled] = useState(() => {
    return localStorage.getItem("healthtwin-voice-over") === "true";
  });
  const { language } = useLanguage();

  const toggleVoiceOver = useCallback(() => {
    setIsVoiceOverEnabled((prev) => {
      const nextState = !prev;
      localStorage.setItem("healthtwin-voice-over", String(nextState));
      if (!nextState) {
        window.speechSynthesis.cancel();
      }
      return nextState;
    });
  }, []);

  const speak = useCallback(
    (text: string) => {
      if (!text || !window.speechSynthesis) return;

      window.speechSynthesis.cancel(); // Stop current speech
      const utterance = new SpeechSynthesisUtterance(text);

      // Map internal language codes to BCP 47 locale tags
      const langMap: Record<string, string> = {
        en: "en-IN", // English (India) provides a good localized accent
        ta: "ta-IN", // Tamil
        hi: "hi-IN", // Hindi
        te: "te-IN", // Telugu
      };

      utterance.lang = langMap[language] || "en-US";
      utterance.rate = 0.9; // Slightly slower for better clarity
      utterance.pitch = 1.0;

      window.speechSynthesis.speak(utterance);
    },
    [language]
  );

  const stop = useCallback(() => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }, []);

  // Global click listener for reading text
  useEffect(() => {
    if (!isVoiceOverEnabled) return;

    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      // Ignore if clicking on the toggle button or explicitly ignored elements
      if (target.closest('[data-voice-toggle]') || target.closest('[data-voice-ignore]')) return;

      let textToRead = "";

      if (["INPUT", "TEXTAREA"].includes(target.tagName)) {
        const input = target as HTMLInputElement;
        textToRead = input.value || input.placeholder || input.name;
      } else {
        // Ensure we find the closest readable block if the user clicks a non-text container
        textToRead = target.getAttribute("aria-label") || target.innerText || target.textContent || "";
      }

      if (textToRead && textToRead.trim().length > 0) {
        speak(textToRead.replace(/\s+/g, " ").trim());
      }
    };

    // Use capture phase to ensure it catches the click before other handlers might stop it
    document.addEventListener("click", handleGlobalClick, true);

    return () => {
      document.removeEventListener("click", handleGlobalClick, true);
    };
  }, [isVoiceOverEnabled, speak]);

  return (
    <VoiceOverContext.Provider value={{ isVoiceOverEnabled, toggleVoiceOver, speak, stop }}>
      {children}
    </VoiceOverContext.Provider>
  );
}

export function useVoiceOver() {
  return useContext(VoiceOverContext);
}
