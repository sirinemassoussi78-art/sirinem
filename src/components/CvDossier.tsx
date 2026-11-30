import {FileText, Mail, MapPin, Phone, Volume2, X} from 'lucide-react';
import {useEffect} from 'react';
import {
  CV_PDF_PATH,
  EDUCATION,
  EXPERIENCES,
  ExperienceCategory,
  LANGUAGES,
  Locale,
  PROFILE,
  SKILL_GROUPS,
} from '../data/cvData';

interface CvDossierProps {
  locale: Locale;
  activeFilter: ExperienceCategory;
  onFilterChange: (filter: ExperienceCategory) => void;
  highlightedId: string | null;
  onSpeakNarrative: (title: string, narrative: string) => void;
  pdfOpen: boolean;
  onClosePdf: () => void;
  onOpenPdf: () => void;
}

export function CvDossier({
  locale,
  activeFilter,
  onFilterChange,
  highlightedId,
  onSpeakNarrative,
  pdfOpen,
  onClosePdf,
  onOpenPdf,
}: CvDossierProps) {
  useEffect(() => {
    if (!pdfOpen) {
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClosePdf();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [pdfOpen, onClosePdf]);

  const filteredExperiences =
    activeFilter === 'all'
      ? EXPERIENCES
      : EXPERIENCES.filter((item) => item.category === activeFilter);

  const filterTabs: {id: ExperienceCategory; label: Record<Locale, string>}[] = [
    {id: 'all', label: {fr: 'Toutes', en: 'All'}},
    {id: 'agency', label: {fr: 'Agence & Marque', en: 'Agency & Brand'}},
    {id: 'events', label: {fr: 'Événementiel', en: 'Events & Client'}},
    {id: 'marketing', label: {fr: 'Marketing', en: 'Marketing'}},
  ];

  return (
    <div className="space-y-16">
      {/* Profile & Contact Summary */}
      <section id="profile" className="scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10 items-start pb-10 border-b border-slate-200">
          <div>
            <div className="text-xs font-medium text-slate-500">
              {PROFILE.kicker[locale]}
            </div>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
              {locale === 'fr' ? 'Profil & Vision 360°' : 'Profile & 360° Perspective'}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-700 max-w-[68ch]">
              {PROFILE.summary[locale]}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  onSpeakNarrative(
                    locale === 'fr'
                      ? 'Présentation · Sirine Massoussi'
                      : 'Elevator Pitch · Sirine Massoussi',
                    PROFILE.elevatorPitch[locale]
                  )
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>
                  {locale === 'fr' ? 'Écouter le pitch (45s)' : 'Listen to Pitch (45s)'}
                </span>
              </button>
              <button
                type="button"
                onClick={onOpenPdf}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs font-medium hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>{locale === 'fr' ? 'Consulter le CV PDF' : 'View Original PDF'}</span>
              </button>
            </div>
          </div>

          <aside className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-semibold text-slate-900">
              {locale === 'fr' ? 'Coordonnées' : 'Contact'}
            </h3>
            <div className="space-y-3 text-sm text-slate-700">
              <a
                href={PROFILE.phoneHref}
                className="flex items-center gap-2.5 hover:text-[#2563EB] transition-colors font-mono tabular-nums text-[13px]"
              >
                <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{PROFILE.phone}</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-2.5 hover:text-[#2563EB] transition-colors text-[13px] break-all"
              >
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{PROFILE.email}</span>
              </a>
              <div className="flex items-center gap-2.5 text-[13px] text-slate-600">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </aside>
        </div>

        {/* Key Highlights Strip (4-column row below hero split) */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="border-t border-slate-200 pt-4">
            <div className="font-mono tabular-nums text-2xl font-semibold text-slate-900">
              04
            </div>
            <div className="mt-1 text-xs text-slate-600">
              {locale === 'fr'
                ? 'Expériences en agence, événementiel & groupe'
                : 'Agency, event & corporate roles'}
            </div>
          </div>
          <div className="border-t border-slate-200 pt-4">
            <div className="font-mono tabular-nums text-2xl font-semibold text-slate-900">
              04
            </div>
            <div className="mt-1 text-xs text-slate-600">
              {locale === 'fr'
                ? 'Langues pratiquées (FR, EN, AR C2 · ES B1)'
                : 'Working languages (FR, EN, AR C2 · ES B1)'}
            </div>
          </div>
          <div className="border-t border-slate-200 pt-4">
            <div className="font-mono tabular-nums text-2xl font-semibold text-slate-900">
              2022–2026
            </div>
            <div className="mt-1 text-xs text-slate-600">
              {locale === 'fr'
                ? 'Bachelor Communication · EFAP Paris'
                : 'Bachelor in Communication · EFAP Paris'}
            </div>
          </div>
          <div className="border-t border-slate-200 pt-4">
            <div className="font-mono tabular-nums text-2xl font-semibold text-slate-900">
              Madrid
            </div>
            <div className="mt-1 text-xs text-slate-600">
              {locale === 'fr'
                ? 'Échange universitaire · IE University'
                : 'International exchange · IE University'}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="scroll-mt-24">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-slate-900">
              {locale === 'fr' ? 'Expériences professionnelles' : 'Professional Experience'}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {locale === 'fr'
                ? 'Cliquez sur « Écouter » sur chaque poste pour lancer la synthèse vocale.'
                : 'Select “Listen” on any role to hear a spoken briefing.'}
            </p>
          </div>

          <div
            role="group"
            aria-label={locale === 'fr' ? 'Filtrer les expériences' : 'Filter experiences'}
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg"
          >
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => onFilterChange(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeFilter === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label[locale]}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredExperiences.map((exp) => {
            const isHighlighted = highlightedId === exp.id;
            return (
              <article
                key={exp.id}
                id={`exp-${exp.id}`}
                className={`bg-white rounded-2xl p-6 transition-colors ${
                  isHighlighted
                    ? 'border-2 border-[#2563EB]'
                    : 'border border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-mono tabular-nums">
                      <span>{exp.period[locale]}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-sans">{exp.location}</span>
                    </div>
                    <h3 className="mt-2 text-lg font-semibold text-slate-900">
                      {exp.role[locale]}
                    </h3>
                    <div className="text-sm font-medium text-[#2563EB]">{exp.company}</div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onSpeakNarrative(
                        `${exp.role[locale]} · ${exp.company}`,
                        exp.voiceNarrative[locale]
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>{locale === 'fr' ? 'Écouter' : 'Listen'}</span>
                  </button>
                </div>

                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {exp.summary[locale]}
                </p>

                <ul className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-[13px] text-slate-700 leading-relaxed">
                  {exp.bullets[locale].map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 rounded-full bg-slate-400 shrink-0"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      {/* Skills & Languages Section */}
      <section id="skills" className="scroll-mt-24">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-slate-200">
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-slate-900">
            {locale === 'fr' ? 'Compétences & Langues' : 'Skills & Languages'}
          </h2>
          <button
            type="button"
            onClick={() =>
              onSpeakNarrative(
                locale === 'fr' ? 'Compétences & Langues' : 'Skills & Languages',
                locale === 'fr'
                  ? "Je maîtrise Photoshop, Illustrator, InDesign, Lightroom, Premiere Pro et le SEO, ainsi que le design graphique et la rédaction de contenu. Je parle couramment français, anglais et arabe au niveau C2, et espagnol au niveau B1."
                  : 'I work with Photoshop, Illustrator, InDesign, Lightroom, Premiere Pro, and SEO, alongside graphic design and content writing. I am fluent in French, English, and Arabic at C2 level, with B1 proficiency in Spanish.'
              )
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>{locale === 'fr' ? 'Écouter la synthèse' : 'Listen to Summary'}</span>
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
          {SKILL_GROUPS.map((group) => (
            <div key={group.id} className="border-t border-slate-200 pt-4">
              <h3 className="text-sm font-semibold text-slate-900">
                {group.label[locale]}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-700">
                {group.items[locale].join(' · ')}
              </p>
            </div>
          ))}

          <div className="border-t border-slate-200 pt-4">
            <h3 className="text-sm font-semibold text-slate-900">
              {locale === 'fr' ? 'Langues' : 'Languages'}
            </h3>
            <dl className="mt-3 space-y-2 text-sm">
              {LANGUAGES.map((lang) => (
                <div
                  key={lang.name.fr}
                  className="flex items-baseline justify-between gap-4"
                >
                  <dt className="text-slate-800">
                    {lang.name[locale]}
                    {lang.note && (
                      <span className="text-xs text-slate-500">
                        {' '}
                        · {lang.note[locale]}
                      </span>
                    )}
                  </dt>
                  <dd className="font-mono tabular-nums text-xs font-medium text-slate-600">
                    {lang.level}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="scroll-mt-24">
        <div className="pb-6 border-b border-slate-200">
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-slate-900">
            {locale === 'fr' ? 'Formation' : 'Education'}
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {EDUCATION.map((edu) => (
            <article
              key={edu.id}
              className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="font-mono tabular-nums text-xs text-slate-500">
                  {edu.period}
                </div>
                <h3 className="mt-2 text-base font-semibold text-slate-900">
                  {edu.degree[locale]}
                </h3>
                <div className="mt-0.5 text-sm font-medium text-[#2563EB]">
                  {edu.institution}
                </div>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {edu.detail[locale]}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onSpeakNarrative(
                    `${edu.degree[locale]} · ${edu.institution}`,
                    edu.voiceNarrative[locale]
                  )
                }
                className="self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>{locale === 'fr' ? 'Écouter' : 'Listen'}</span>
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* PDF Modal Viewer */}
      {pdfOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={locale === 'fr' ? 'CV Original PDF' : 'Original PDF CV'}
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={onClosePdf}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 w-full max-w-4xl h-[85vh] flex flex-col overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-200">
              <div className="text-sm font-semibold text-slate-900 truncate">
                {locale === 'fr'
                  ? 'Sirine Massoussi — CV Original (PDF)'
                  : 'Sirine Massoussi — Original CV (PDF)'}
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={CV_PDF_PATH}
                  download="Sirine_Massoussi_CV.pdf"
                  className="px-3.5 py-1.5 rounded-lg bg-[#2563EB] text-white text-xs font-medium hover:bg-[#1D4ED8] whitespace-nowrap"
                >
                  {locale === 'fr' ? 'Télécharger' : 'Download'}
                </a>
                <button
                  type="button"
                  onClick={onClosePdf}
                  aria-label={locale === 'fr' ? 'Fermer' : 'Close'}
                  className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <iframe
              src={CV_PDF_PATH}
              title="Sirine Massoussi CV PDF"
              className="w-full flex-1 bg-slate-100"
            />
          </div>
        </div>
      )}
    </div>
  );
}
