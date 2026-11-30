import {useCallback, useEffect, useRef, useState} from 'react';
import {Locale} from '../data/cvData';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  length: number;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike extends Event {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

interface SpeechRecognitionErrorEventLike extends Event {
  error: string;
}

interface SpeechRecognitionLike extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

function getSpeechRecognitionCtor(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') {
    return null;
  }
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

export interface UseVoiceStudioOptions {
  locale: Locale;
  onFinalTranscript: (transcript: string) => void;
}

export function useVoiceStudio({locale, onFinalTranscript}: UseVoiceStudioOptions) {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>('');
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [micLevels, setMicLevels] = useState<number[]>(() => new Array(32).fill(0));

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const onFinalTranscriptRef = useRef(onFinalTranscript);

  useEffect(() => {
    onFinalTranscriptRef.current = onFinalTranscript;
  }, [onFinalTranscript]);

  const recognitionSupported = Boolean(getSpeechRecognitionCtor());
  const synthesisSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  // Load available browser TTS voices
  useEffect(() => {
    if (!synthesisSupported) {
      return;
    }

    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      setVoices(list);
    };

    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
    };
  }, [synthesisSupported]);

  // Filter voices matching current locale (fallback to all voices if none match)
  const matchingVoices = voices.filter((v) =>
    v.lang.toLowerCase().startsWith(locale === 'fr' ? 'fr' : 'en')
  );
  const availableVoices = matchingVoices.length > 0 ? matchingVoices : voices;

  useEffect(() => {
    if (availableVoices.length === 0) {
      setSelectedVoiceURI('');
      return;
    }
    const stillValid = availableVoices.some((v) => v.voiceURI === selectedVoiceURI);
    if (!stillValid) {
      setSelectedVoiceURI(availableVoices[0].voiceURI);
    }
  }, [availableVoices, selectedVoiceURI]);

  const cleanupAudioAnalyser = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close().catch(() => {});
      audioContextRef.current = null;
    }
    setMicLevels(new Array(32).fill(0));
  }, []);

  const startAudioAnalyser = useCallback(async () => {
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({audio: true});
      mediaStreamRef.current = stream;
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as {webkitAudioContext?: typeof AudioContext}).webkitAudioContext;
      if (!AudioCtx) {
        return;
      }
      const ctx = new AudioCtx();
      audioContextRef.current = ctx;
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.78;
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      const tick = () => {
        analyser.getByteFrequencyData(data);
        const bars: number[] = [];
        for (let i = 0; i < 32; i++) {
          const val = data[i] ?? 0;
          bars.push(Math.min(1, val / 210));
        }
        setMicLevels(bars);
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    } catch {
      // SpeechRecognition handles microphone permission errors cleanly; visualizer stays calm if denied.
    }
  }, []);

  const stopSpeaking = useCallback(() => {
    if (!synthesisSupported) {
      return;
    }
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }, [synthesisSupported]);

  const speak = useCallback(
    (text: string) => {
      if (!synthesisSupported || !text.trim()) {
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = locale === 'fr' ? 'fr-FR' : 'en-US';
      utterance.rate = speechRate;

      const chosen = voices.find((v) => v.voiceURI === selectedVoiceURI);
      if (chosen) {
        utterance.voice = chosen;
      }

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    },
    [locale, selectedVoiceURI, speechRate, synthesisSupported, voices]
  );

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors if already ended
      }
    }
    cleanupAudioAnalyser();
    setIsListening(false);
  }, [cleanupAudioAnalyser]);

  const startListening = useCallback(() => {
    setErrorMessage(null);
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setErrorMessage(
        locale === 'fr'
          ? 'La reconnaissance vocale nécessite Chrome, Edge ou Safari. Utilisez le champ texte ci-dessous.'
          : 'Voice recognition requires Chrome, Edge, or Safari. Please use the text input below.'
      );
      return;
    }

    stopSpeaking();

    try {
      const recognition = new Ctor();
      recognition.lang = locale === 'fr' ? 'fr-FR' : 'en-US';
      recognition.continuous = false;
      recognition.interimResults = true;

      recognition.onstart = () => {
        setIsListening(true);
        setInterimTranscript('');
        startAudioAnalyser();
      };

      recognition.onresult = (event) => {
        let interim = '';
        let finalText = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const chunk = event.results[i][0]?.transcript ?? '';
          if (event.results[i].isFinal) {
            finalText += chunk;
          } else {
            interim += chunk;
          }
        }
        if (interim) {
          setInterimTranscript(interim.trim());
        }
        if (finalText.trim()) {
          setInterimTranscript('');
          onFinalTranscriptRef.current(finalText.trim());
        }
      };

      recognition.onerror = (event) => {
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setErrorMessage(
            locale === 'fr'
              ? 'Accès au microphone refusé. Autorisez le micro dans votre navigateur ou posez votre question par écrit.'
              : 'Microphone access denied. Enable mic permissions in your browser or type your question below.'
          );
        } else if (event.error === 'no-speech') {
          setErrorMessage(
            locale === 'fr'
              ? 'Aucune voix détectée. Réessayez ou tapez votre question.'
              : 'No speech detected. Try again or type your question.'
          );
        } else if (event.error !== 'aborted') {
          setErrorMessage(
            locale === 'fr'
              ? `Erreur vocale (${event.error}). Utilisez la saisie texte ci-dessous.`
              : `Voice error (${event.error}). Use the text box below.`
          );
        }
        cleanupAudioAnalyser();
        setIsListening(false);
      };

      recognition.onend = () => {
        cleanupAudioAnalyser();
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      cleanupAudioAnalyser();
      setIsListening(false);
      setErrorMessage(
        locale === 'fr'
          ? 'Impossible de démarrer le microphone. Utilisez le champ texte ci-dessous.'
          : 'Unable to start microphone. Please use the text input below.'
      );
    }
  }, [cleanupAudioAnalyser, locale, startAudioAnalyser, stopSpeaking]);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // Ignore
        }
      }
      if (synthesisSupported) {
        window.speechSynthesis.cancel();
      }
      cleanupAudioAnalyser();
    };
  }, [cleanupAudioAnalyser, synthesisSupported]);

  return {
    recognitionSupported,
    synthesisSupported,
    isListening,
    isSpeaking,
    interimTranscript,
    errorMessage,
    setErrorMessage,
    availableVoices,
    selectedVoiceURI,
    setSelectedVoiceURI,
    speechRate,
    setSpeechRate,
    micLevels,
    startListening,
    stopListening,
    speak,
    stopSpeaking,
  };
}
