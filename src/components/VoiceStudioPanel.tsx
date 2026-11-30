import {useEffect, useState} from 'react';
import {
  Check,
  Copy,
  Download,
  Mic,
  MicOff,
  Send,
  Square,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {Locale, QUICK_PROMPTS, VoiceAnswer} from '../data/cvData';
import {WaveformCanvas} from './WaveformCanvas';

export type StudioTab = 'assistant' | 'notes';

interface VoiceStudioPanelProps {
  locale: Locale;
  onLocaleChange: (next: Locale) => void;
  studioTab: StudioTab;
  onStudioTabChange: (tab: StudioTab) => void;
  isListening: boolean;
  isSpeaking: boolean;
  interimTranscript: string;
  lastQuery: string;
  activeAnswer: VoiceAnswer;
  autoSpeak: boolean;
  onAutoSpeakChange: (value: boolean) => void;
  errorMessage: string | null;
  availableVoices: SpeechSynthesisVoice[];
  selectedVoiceURI: string;
  onSelectVoiceURI: (uri: string) => void;
  speechRate: number;
  onSpeechRateChange: (rate: number) => void;
  micLevels: number[];
  recognitionSupported: boolean;
  synthesisSupported: boolean;
  onToggleListening: () => void;
  onSubmitQuery: (query: string) => void;
  onReplayAnswer: () => void;
  onStopSpeaking: () => void;
  onJumpToSection: (sectionId: string, highlightId?: string) => void;
  onOpenPdf: () => void;
  onSpeakText: (title: string, text: string) => void;
  notesText: string;
  onNotesTextChange: (value: string) => void;
}

export function VoiceStudioPanel({
  locale,
  onLocaleChange,
  studioTab,
  onStudioTabChange,
  isListening,
  isSpeaking,
  interimTranscript,
  lastQuery,
  activeAnswer,
  autoSpeak,
  onAutoSpeakChange,
  errorMessage,
  availableVoices,
  selectedVoiceURI,
  onSelectVoiceURI,
  speechRate,
  onSpeechRateChange,
  micLevels,
  recognitionSupported,
  synthesisSupported,
  onToggleListening,
  onSubmitQuery,
  onReplayAnswer,
  onStopSpeaking,
  onJumpToSection,
  onOpenPdf,
  onSpeakText,
  notesText,
  onNotesTextChange,
}: VoiceStudioPanelProps) {
  const [typedInput, setTypedInput] = useState('');
  const [copiedNotes, setCopiedNotes] = useState(false);

  useEffect(() => {
    if (!copiedNotes) {
      return;
    }
    const timer = window.setTimeout(() => setCopiedNotes(false), 1800);
    return () => window.clearTimeout(timer);
  }, [copiedNotes]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = typedInput.trim();
    if (!cleaned) {
      return;
    }
    onSubmitQuery(cleaned);
    setTypedInput('');
  };

  const handleCopyNotes = async () => {
    if (!notesText.trim()) {
      return;
    }
    try {
      await navigator.clipboard.writeText(notesText);
      setCopiedNotes(true);
    } catch {
      // Clipboard API may be blocked in restricted contexts
    }
  };

  const handleDownloadNotes = () => {
    if (!notesText.trim()) {
      return;
    }
    const blob = new Blob([notesText], {type: 'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `sirine-massoussi-voice-notes-${locale}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const stateLabel = isListening
    ? locale === 'fr'
      ? 'Écoute en cours'
      : 'Listening'
    : isSpeaking
      ? locale === 'fr'
        ? 'Lecture vocale'
        : 'Speaking'
      : locale === 'fr'
        ? 'Prêt'
        : 'Ready';

  return (
    <section
      id="voice-studio"
      aria-label={locale === 'fr' ? 'Studio vocal interactif' : 'Interactive Voice Studio'}
      className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm"
    >
      {/* Workspace Toolbar: Mode Tabs & Language Switch */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div
          role="tablist"
          aria-label={locale === 'fr' ? 'Outil vocal' : 'Voice tool mode'}
          className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
        >
          <button
            type="button"
            role="tab"
            aria-selected={studioTab === 'assistant'}
            onClick={() => onStudioTabChange('assistant')}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
              studioTab === 'assistant'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {locale === 'fr' ? 'Assistant CV' : 'Ask CV'}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={studioTab === 'notes'}
            onClick={() => onStudioTabChange('notes')}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
              studioTab === 'notes'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {locale === 'fr' ? 'Dictée & Notes' : 'Voice Notes'}
          </button>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-500 whitespace-nowrap">
            {locale === 'fr' ? 'Langue vocale' : 'Voice language'}
          </span>
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => onLocaleChange('fr')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                locale === 'fr'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => onLocaleChange('en')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                locale === 'en'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </div>

      {/* Live Microphone & Waveform Deck */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-6 items-center">
        <button
          type="button"
          onClick={onToggleListening}
          disabled={!recognitionSupported}
          className={`inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap shrink-0 min-h-[48px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] disabled:opacity-50 disabled:cursor-not-allowed ${
            isListening
              ? 'bg-red-600 text-white hover:bg-red-700'
              : 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]'
          }`}
        >
          {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          <span>
            {isListening
              ? locale === 'fr'
                ? 'Arrêter le micro'
                : 'Stop Listening'
              : studioTab === 'notes'
                ? locale === 'fr'
                  ? 'Dicter une note'
                  : 'Dictate Note'
                : locale === 'fr'
                  ? 'Poser une question vocale'
                  : 'Start Voice Question'}
          </span>
        </button>

        <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 flex items-center gap-4">
          <div className="min-w-[92px]">
            <div className="text-[11px] font-medium text-slate-500">
              {locale === 'fr' ? 'État audio' : 'Audio state'}
            </div>
            <div
              className={`text-xs font-semibold ${
                isListening
                  ? 'text-[#2563EB]'
                  : isSpeaking
                    ? 'text-slate-900'
                    : 'text-slate-600'
              }`}
            >
              {stateLabel}
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <WaveformCanvas
              isListening={isListening}
              isSpeaking={isSpeaking}
              micLevels={micLevels}
            />
          </div>
        </div>
      </div>

      {/* Live Interim Transcript or Error Banner */}
      {interimTranscript && (
        <div className="mt-4 px-4 py-2.5 bg-blue-50 border border-blue-200 rounded-lg text-sm text-slate-800">
          <span className="font-medium text-[#2563EB]">
            {locale === 'fr' ? 'Transcription : ' : 'Hearing: '}
          </span>
          <span>{interimTranscript}</span>
        </div>
      )}

      {errorMessage && (
        <div
          role="status"
          className="mt-4 px-4 py-2.5 bg-amber-50 border border-amber-200 rounded-lg text-sm text-amber-900"
        >
          {errorMessage}
        </div>
      )}

      {studioTab === 'assistant' ? (
        <div className="mt-6 space-y-6">
          {/* Answer Readout & Speech Controls */}
          <div className="border-t border-slate-200 pt-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span>{locale === 'fr' ? 'Réponse vocale' : 'Spoken answer'}</span>
                  {lastQuery && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-slate-700">“{lastQuery}”</span>
                    </>
                  )}
                </div>
                <h2 className="mt-1 text-xl font-semibold text-slate-900">
                  {activeAnswer.title}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {synthesisSupported && (
                  <>
                    {isSpeaking ? (
                      <button
                        type="button"
                        onClick={onStopSpeaking}
                        className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Square className="w-3.5 h-3.5" />
                        <span>{locale === 'fr' ? 'Stop' : 'Stop'}</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={onReplayAnswer}
                        className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>{locale === 'fr' ? 'Écouter' : 'Speak Answer'}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => onAutoSpeakChange(!autoSpeak)}
                      aria-pressed={autoSpeak}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        autoSpeak
                          ? 'border-[#2563EB]/30 bg-blue-50 text-[#1D4ED8]'
                          : 'border-slate-200 bg-white text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {autoSpeak ? (
                        <Volume2 className="w-3.5 h-3.5" />
                      ) : (
                        <VolumeX className="w-3.5 h-3.5" />
                      )}
                      <span>{locale === 'fr' ? 'Lecture auto' : 'Auto-speak'}</span>
                    </button>
                  </>
                )}
              </div>
            </div>

            <p className="mt-3 text-[15px] leading-relaxed text-slate-700">
              {activeAnswer.answer}
            </p>

            {/* Context Link & Speech Parameters */}
            <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-4">
                {activeAnswer.sectionId && (
                  <button
                    type="button"
                    onClick={() =>
                      onJumpToSection(activeAnswer.sectionId!, activeAnswer.highlightId)
                    }
                    className="text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    {locale === 'fr'
                      ? 'Voir la section correspondante →'
                      : 'Jump to matching CV section →'}
                  </button>
                )}
                {activeAnswer.action === 'open-pdf' && (
                  <button
                    type="button"
                    onClick={onOpenPdf}
                    className="text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    {locale === 'fr' ? 'Ouvrir le PDF →' : 'Open PDF viewer →'}
                  </button>
                )}
              </div>

              {synthesisSupported && (
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
                  {availableVoices.length > 0 && (
                    <label className="flex items-center gap-2">
                      <span className="whitespace-nowrap">
                        {locale === 'fr' ? 'Voix' : 'Voice'}
                      </span>
                      <select
                        value={selectedVoiceURI}
                        onChange={(e) => onSelectVoiceURI(e.target.value)}
                        className="max-w-[180px] truncate rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800 focus:outline-2 focus:outline-[#2563EB]"
                      >
                        {availableVoices.map((voice) => (
                          <option key={voice.voiceURI} value={voice.voiceURI}>
                            {voice.name}
                          </option>
                        ))}
                      </select>
                    </label>
                  )}

                  <label className="flex items-center gap-2">
                    <span className="whitespace-nowrap">
                      {locale === 'fr' ? 'Vitesse' : 'Speed'}
                    </span>
                    <input
                      type="range"
                      min="0.8"
                      max="1.3"
                      step="0.05"
                      value={speechRate}
                      onChange={(e) => onSpeechRateChange(parseFloat(e.target.value))}
                      className="w-20 accent-[#2563EB] cursor-pointer"
                    />
                    <span className="font-mono tabular-nums text-slate-800 w-9">
                      {speechRate.toFixed(2)}x
                    </span>
                  </label>
                </div>
              )}
            </div>
          </div>

          {/* Curated Voice Prompts */}
          <div className="border-t border-slate-200 pt-5">
            <div className="text-xs font-medium text-slate-500 mb-3">
              {locale === 'fr'
                ? 'Questions rapides — cliquez pour écouter ou demandez au micro'
                : 'Quick prompts — click to hear or ask aloud'}
            </div>
            <div className="flex flex-wrap gap-2">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt.id}
                  type="button"
                  onClick={() => onSubmitQuery(prompt.query[locale])}
                  className="px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 hover:border-slate-300 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {prompt.label[locale]}
                </button>
              ))}
            </div>
          </div>

          {/* Written Input Fallback */}
          <form onSubmit={handleFormSubmit} className="flex items-center gap-2.5 pt-1">
            <input
              type="text"
              value={typedInput}
              onChange={(e) => setTypedInput(e.target.value)}
              placeholder={
                locale === 'fr'
                  ? 'Posez une question (ex: Publicis, compétences, Madrid, contact...)'
                  : 'Ask a question (e.g., Publicis, skills, Madrid, contact...)'
              }
              aria-label={locale === 'fr' ? 'Question écrite' : 'Written question'}
              className="flex-1 min-w-0 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{locale === 'fr' ? 'Envoyer' : 'Ask'}</span>
            </button>
          </form>
        </div>
      ) : (
        /* Voice Notes / Interview Memo Dictation Pad */
        <div className="mt-6 border-t border-slate-200 pt-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                {locale === 'fr'
                  ? 'Bloc-notes de dictée vocale'
                  : 'Voice Dictation Notepad'}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {locale === 'fr'
                  ? 'Dictez vos notes d’entretien ou entraînez votre pitch. Enregistré localement dans votre navigateur.'
                  : 'Dictate interview notes or rehearse your spoken pitch. Saved locally in your browser.'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyNotes}
                disabled={!notesText.trim()}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedNotes ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>
                  {copiedNotes
                    ? locale === 'fr'
                      ? 'Copié'
                      : 'Copied'
                    : locale === 'fr'
                      ? 'Copier'
                      : 'Copy'}
                </span>
              </button>
              <button
                type="button"
                onClick={handleDownloadNotes}
                disabled={!notesText.trim()}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{locale === 'fr' ? 'Exporter .txt' : 'Export .txt'}</span>
              </button>
              <button
                type="button"
                onClick={() => onNotesTextChange('')}
                disabled={!notesText.trim()}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{locale === 'fr' ? 'Effacer' : 'Clear'}</span>
              </button>
            </div>
          </div>

          <textarea
            rows={7}
            value={notesText}
            onChange={(e) => onNotesTextChange(e.target.value)}
            placeholder={
              locale === 'fr'
                ? 'Cliquez sur « Dicter une note » ci-dessus pour transcrire votre voix directement ici, ou saisissez vos notes...'
                : 'Click "Dictate Note" above to transcribe your voice directly here, or type your notes...'
            }
            className="w-full rounded-xl border border-slate-300 bg-slate-50/50 p-4 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none"
          />

          <div className="flex items-center justify-between text-xs text-slate-500 font-mono tabular-nums">
            <span>
              {notesText.trim()
                ? `${notesText.trim().split(/\s+/).length} ${locale === 'fr' ? 'mots' : 'words'}`
                : `0 ${locale === 'fr' ? 'mots' : 'words'}`}
            </span>
            {synthesisSupported && notesText.trim() && (
              <button
                type="button"
                onClick={() =>
                  onSpeakText(
                    locale === 'fr' ? 'Notes dictées' : 'Dictated Notes',
                    notesText
                  )
                }
                className="font-sans inline-flex items-center gap-1.5 text-xs font-medium text-[#2563EB] hover:text-[#1D4ED8] hover:underline whitespace-nowrap cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>{locale === 'fr' ? 'Relire à haute voix' : 'Read Note Aloud'}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
