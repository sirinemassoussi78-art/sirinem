import {useCallback, useEffect, useRef, useState} from 'react';
import {CvDossier} from './components/CvDossier';
import {StudioTab, VoiceStudioPanel} from './components/VoiceStudioPanel';
import {
  CV_PDF_PATH,
  ExperienceCategory,
  Locale,
  PROFILE,
  VoiceAnswer,
  resolveVoiceQuery,
} from './data/cvData';
import {useVoiceStudio} from './hooks/useVoiceStudio';

const NOTES_STORAGE_KEY = 'sirine_voice_studio_notes_v1';

function buildInitialAnswer(locale: Locale): VoiceAnswer {
  return {
    title: locale === 'fr' ? 'Présentation · Sirine Massoussi' : 'Profile · Sirine Massoussi',
    answer: PROFILE.elevatorPitch[locale],
    sectionId: 'profile',
  };
}

export default function App() {
  const [locale, setLocale] = useState<Locale>('fr');
  const [studioTab, setStudioTab] = useState<StudioTab>('assistant');
  const [lastQuery, setLastQuery] = useState<string>('');
  const [activeAnswer, setActiveAnswer] = useState<VoiceAnswer>(() => buildInitialAnswer('fr'));
  const [autoSpeak, setAutoSpeak] = useState<boolean>(true);
  const [activeFilter, setActiveFilter] = useState<ExperienceCategory>('all');
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [pdfOpen, setPdfOpen] = useState<boolean>(false);
  const [notesText, setNotesText] = useState<string>(() => {
    try {
      return localStorage.getItem(NOTES_STORAGE_KEY) ?? '';
    } catch {
      return '';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(NOTES_STORAGE_KEY, notesText);
    } catch {
      // Ignore storage quota errors
    }
  }, [notesText]);

  const scrollToSection = useCallback((sectionId: string, highlightId?: string) => {
    if (highlightId) {
      setActiveFilter('all');
      setHighlightedId(highlightId);
    }
    const targetId = highlightId ? `exp-${highlightId}` : sectionId;
    const el = document.getElementById(targetId) ?? document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }, []);

  const handleRecognitionResult = useCallback(
    (transcript: string) => {
      if (studioTab === 'notes') {
        setNotesText((prev) => (prev.trim() ? `${prev.trim()} ${transcript}` : transcript));
        return;
      }

      const resolved = resolveVoiceQuery(transcript, locale);
      setLastQuery(transcript);
      setActiveAnswer(resolved);
      if (resolved.highlightId) {
        setActiveFilter('all');
        setHighlightedId(resolved.highlightId);
      }
      if (resolved.action === 'open-pdf') {
        setPdfOpen(true);
      }
      if (autoSpeak) {
        speakRef.current(resolved.answer);
      }
    },
    [autoSpeak, locale, studioTab]
  );

  const speakRef = useRef<(text: string) => void>(() => {});

  const voiceWithSpeech = useVoiceStudio({
    locale,
    onFinalTranscript: handleRecognitionResult,
  });

  useEffect(() => {
    speakRef.current = voiceWithSpeech.speak;
  }, [voiceWithSpeech.speak]);

  const handleLocaleChange = (next: Locale) => {
    voiceWithSpeech.stopSpeaking();
    setLocale(next);
    setLastQuery('');
    setActiveAnswer(buildInitialAnswer(next));
  };

  const handleToggleListening = () => {
    if (voiceWithSpeech.isListening) {
      voiceWithSpeech.stopListening();
    } else {
      voiceWithSpeech.startListening();
    }
  };

  const handleSpeakNarrative = (title: string, narrative: string) => {
    setStudioTab('assistant');
    setLastQuery('');
    setActiveAnswer({title, answer: narrative});
    voiceWithSpeech.speak(narrative);
  };

  const handleSpeakNote = (_title: string, text: string) => {
    voiceWithSpeech.speak(text);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-serif text-2xl font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Sirine Massoussi
          </a>

          <nav
            aria-label={locale === 'fr' ? 'Navigation principale' : 'Primary navigation'}
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#voice-studio"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {locale === 'fr' ? 'Studio vocal' : 'Voice Studio'}
            </a>
            <a
              href="#experience"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {locale === 'fr' ? 'Expériences' : 'Experience'}
            </a>
            <a
              href="#skills"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {locale === 'fr' ? 'Compétences' : 'Skills'}
            </a>
            <a
              href="#education"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {locale === 'fr' ? 'Formation' : 'Education'}
            </a>
          </nav>

          <div className="shrink-0">
            <a
              href={CV_PDF_PATH}
              download="Sirine_Massoussi_CV.pdf"
              className="inline-flex items-center px-4 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-semibold hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
            >
              {locale === 'fr' ? 'Télécharger CV' : 'Download CV'}
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="top" className="flex-1 max-w-[1200px] w-full mx-auto px-6 py-10 sm:py-14 space-y-16">
        {/* Hero Intro */}
        <section className="space-y-6">
          <div className="max-w-3xl">
            <div className="text-xs font-medium text-slate-500">
              {PROFILE.kicker[locale]} · {PROFILE.location}
            </div>
            <h1 className="mt-2 font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-tight leading-[1.08] text-slate-900">
              {locale === 'fr'
                ? 'Explorez mon parcours par la voix'
                : 'Explore my CV through voice'}
            </h1>
            <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-[65ch]">
              {locale === 'fr'
                ? "Posez une question au micro sur mes expériences chez Publicis Saatchi, Comet Meetings, Ykone ou Accor, écoutez une synthèse parlée en français ou en anglais, ou dictez vos notes d'entretien."
                : 'Ask a question by voice about my work at Publicis Saatchi, Comet Meetings, Ykone, or Accor, listen to spoken answers in English or French, or dictate interview notes.'}
            </p>
          </div>

          {/* Focal Voice App Tool */}
          <VoiceStudioPanel
            locale={locale}
            onLocaleChange={handleLocaleChange}
            studioTab={studioTab}
            onStudioTabChange={setStudioTab}
            isListening={voiceWithSpeech.isListening}
            isSpeaking={voiceWithSpeech.isSpeaking}
            interimTranscript={voiceWithSpeech.interimTranscript}
            lastQuery={lastQuery}
            activeAnswer={activeAnswer}
            autoSpeak={autoSpeak}
            onAutoSpeakChange={setAutoSpeak}
            errorMessage={voiceWithSpeech.errorMessage}
            availableVoices={voiceWithSpeech.availableVoices}
            selectedVoiceURI={voiceWithSpeech.selectedVoiceURI}
            onSelectVoiceURI={voiceWithSpeech.setSelectedVoiceURI}
            speechRate={voiceWithSpeech.speechRate}
            onSpeechRateChange={voiceWithSpeech.setSpeechRate}
            micLevels={voiceWithSpeech.micLevels}
            recognitionSupported={voiceWithSpeech.recognitionSupported}
            synthesisSupported={voiceWithSpeech.synthesisSupported}
            onToggleListening={handleToggleListening}
            onSubmitQuery={(q) => {
              voiceWithSpeech.setErrorMessage(null);
              const resolved = resolveVoiceQuery(q, locale);
              setLastQuery(q);
              setActiveAnswer(resolved);
              if (resolved.highlightId) {
                setActiveFilter('all');
                setHighlightedId(resolved.highlightId);
              }
              if (resolved.action === 'open-pdf') {
                setPdfOpen(true);
              }
              if (autoSpeak) {
                voiceWithSpeech.speak(resolved.answer);
              }
            }}
            onReplayAnswer={() => voiceWithSpeech.speak(activeAnswer.answer)}
            onStopSpeaking={voiceWithSpeech.stopSpeaking}
            onJumpToSection={scrollToSection}
            onOpenPdf={() => setPdfOpen(true)}
            onSpeakText={handleSpeakNote}
            notesText={notesText}
            onNotesTextChange={setNotesText}
          />
        </section>

        {/* Interactive CV Dossier */}
        <CvDossier
          locale={locale}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          highlightedId={highlightedId}
          onSpeakNarrative={handleSpeakNarrative}
          pdfOpen={pdfOpen}
          onClosePdf={() => setPdfOpen(false)}
          onOpenPdf={() => setPdfOpen(true)}
        />
      </main>

      {/* Clean Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <span>
            Sirine Massoussi · {PROFILE.email} · {PROFILE.phone}
          </span>
          <div className="flex items-center gap-4">
            <a
              href={CV_PDF_PATH}
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-900 transition-colors"
            >
              {locale === 'fr' ? 'Ouvrir le PDF' : 'Open PDF'}
            </a>
            <a href="#top" className="hover:text-slate-900 transition-colors">
              {locale === 'fr' ? 'Haut de page' : 'Back to top'}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
