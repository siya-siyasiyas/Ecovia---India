import { useCallback, useEffect, useRef, useState } from 'react';
import type { LanguageCode } from '../i18n/translations';
import { VOICE_LOCALES } from '../i18n/assistantTranslations';

type BrowserSpeechRecognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: { results: ArrayLike<{ 0: { transcript: string } }> }) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
};

type SpeechRecognitionCtor = new () => BrowserSpeechRecognition;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

export type MicErrorCode = 'unsupported' | 'denied' | 'error' | null;

export function useVoiceAssistant(lang: LanguageCode) {
  const locale = VOICE_LOCALES[lang] ?? 'en-IN';

  const [sttSupported, setSttSupported] = useState<boolean>(false);
  const [ttsSupported, setTtsSupported] = useState<boolean>(false);
  const [listening, setListening] = useState<boolean>(false);
  const [speaking, setSpeaking] = useState<boolean>(false);
  const [muted, setMuted] = useState<boolean>(false);
  const [activeSpeechId, setActiveSpeechId] = useState<string | null>(null);
  const [micError, setMicError] = useState<MicErrorCode>(null);

  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);

  useEffect(() => {
    setSttSupported(Boolean(getSpeechRecognitionCtor()));
    setTtsSupported(
      typeof window !== 'undefined' && 'speechSynthesis' in window
    );
  }, []);

  const stopSpeaking = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser cancel errors
      }
    }
    setSpeaking(false);
    setActiveSpeechId(null);
  }, []);

  const stopListening = useCallback(() => {
    const rec = recognitionRef.current;
    if (rec) {
      try {
        rec.stop();
      } catch {
        // Ignore stop errors
      }
      recognitionRef.current = null;
    }
    setListening(false);
  }, []);

  useEffect(() => {
    return () => {
      stopListening();
      stopSpeaking();
    };
  }, [stopListening, stopSpeaking]);

  const startListening = useCallback(
    (onTranscript: (text: string) => void) => {
      setMicError(null);
      const Ctor = getSpeechRecognitionCtor();
      if (!Ctor) {
        setMicError('unsupported');
        return;
      }

      stopSpeaking();
      stopListening();

      try {
        const rec = new Ctor();
        rec.lang = locale;
        rec.continuous = false;
        rec.interimResults = false;
        rec.maxAlternatives = 1;

        rec.onresult = (event) => {
          const first = event.results?.[0]?.[0]?.transcript?.trim();
          if (first) {
            onTranscript(first);
          }
        };

        rec.onerror = (event) => {
          const code = event?.error;
          if (code === 'not-allowed' || code === 'service-not-allowed') {
            setMicError('denied');
          } else if (code !== 'aborted') {
            setMicError('error');
          }
          setListening(false);
          recognitionRef.current = null;
        };

        rec.onend = () => {
          setListening(false);
          recognitionRef.current = null;
        };

        recognitionRef.current = rec;
        setListening(true);
        rec.start();
      } catch {
        setMicError('error');
        setListening(false);
      }
    },
    [locale, stopListening, stopSpeaking]
  );

  const speak = useCallback(
    (text: string, id = 'default', overrideLang?: LanguageCode) => {
      if (muted) return;
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        return;
      }
      const clean = text.replace(/[*_`#•]+/g, ' ').replace(/\s+/g, ' ').trim();
      if (!clean) return;

      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(clean);
        const targetLocale = VOICE_LOCALES[overrideLang ?? lang] ?? 'en-IN';
        utter.lang = targetLocale;
        utter.rate = 0.98;
        utter.pitch = 1.0;

        const voices = window.speechSynthesis.getVoices();
        const langPrefix = targetLocale.split('-')[0].toLowerCase();
        const matched =
          voices.find((v) => v.lang.toLowerCase() === targetLocale.toLowerCase()) ||
          voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix));
        if (matched) {
          utter.voice = matched;
        }

        utter.onstart = () => {
          setSpeaking(true);
          setActiveSpeechId(id);
        };
        utter.onend = () => {
          setSpeaking(false);
          setActiveSpeechId(null);
        };
        utter.onerror = () => {
          setSpeaking(false);
          setActiveSpeechId(null);
        };

        setSpeaking(true);
        setActiveSpeechId(id);
        window.speechSynthesis.speak(utter);
      } catch {
        setSpeaking(false);
        setActiveSpeechId(null);
      }
    },
    [lang, muted]
  );

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      if (!prev) {
        stopSpeaking();
      }
      return !prev;
    });
  }, [stopSpeaking]);

  return {
    locale,
    sttSupported,
    ttsSupported,
    listening,
    speaking,
    muted,
    activeSpeechId,
    micError,
    clearMicError: () => setMicError(null),
    startListening,
    stopListening,
    speak,
    stopSpeaking,
    toggleMute,
  };
}
