import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Lightbulb,
  BookOpenText,
  Layers,
  Image as ImageIcon,
  Columns2,
  ShieldAlert,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Check,
  Maximize2,
  X,
  Link2,
  Share2,
  Award,
  LayoutList,
  BookOpen,
} from 'lucide-react';
import { OtiyaDocument } from '../data/types';
import { GLOSSARY } from '../data/glossary';
import { InteractiveDiagram } from './InteractiveDiagram';

interface OtiyaViewProps {
  otiya: OtiyaDocument;
  isCompleted: boolean;
  onToggleComplete: () => void;
  onOpenTerm: (termId: string) => void;
  onPrev: (() => void) | null;
  onNext: (() => void) | null;
  prevLabel?: string;
  nextLabel?: string;
  onOpenReview?: (() => void) | null;
  onNextPart?: (() => void) | null;
  nextPartLabel?: string;
  chapterProgress?: {
    current: number;
    total: number;
    chapterLabel: string;
  };
}

type VisualMode = 'diagram' | 'illustration' | 'both';
type StudyTab = 'simple' | 'source' | 'all';

export const OtiyaView: React.FC<OtiyaViewProps> = ({
  otiya,
  isCompleted,
  onToggleComplete,
  onOpenTerm,
  onPrev,
  onNext,
  prevLabel = 'לאות הקודמת',
  nextLabel = 'לאות הבאה',
  onOpenReview = null,
  onNextPart = null,
  nextPartLabel = 'לחלק הבא',
  chapterProgress,
}) => {
  const [visualMode, setVisualMode] = useState<VisualMode>(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'diagram' : 'both'
  );
  const [studyTab, setStudyTab] = useState<StudyTab>('simple');
  const [activeCommentaryId, setActiveCommentaryId] = useState<string>(
    otiya.commentaries[0]?.id ?? ''
  );
  const [quickTermId, setQuickTermId] = useState<string | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Reset inline term popover when switching Otiya
  useEffect(() => {
    setQuickTermId(null);
  }, [otiya.id]);

  const quickTerm = quickTermId ? GLOSSARY[quickTermId] : null;

  const shareText = `${otiya.shortTitle} — תלמוד עשר הספירות (לימוד ויזואלי ופשוט)\n${window.location.href}`;

  const handleCopyOrNativeShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `${otiya.shortTitle} | תלמוד עשר הספירות`,
          text: otiya.simpleExplanation.oneSentence,
          url: window.location.href,
        });
        return;
      } catch {
        // user cancelled or unsupported — fall back to clipboard
      }
    }
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleWhatsAppShare = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  // Ensure active commentary stays synced when switching Otiya
  const activeCommentary =
    otiya.commentaries.find((c) => c.id === activeCommentaryId) ??
    otiya.commentaries[0];

  const showSimple = studyTab === 'simple' || studyTab === 'all';
  const showSource = studyTab === 'source' || studyTab === 'all';

  return (
    <article className="otiya-document">
      {/* Thin Chapter Pace Indicator */}
      {chapterProgress && chapterProgress.total > 0 && (
        <div className="flex items-center gap-3 px-1">
          <span className="text-[11px] font-bold text-[var(--muted-foreground)] whitespace-nowrap">
            {chapterProgress.chapterLabel} • אות {chapterProgress.current} מתוך{' '}
            {chapterProgress.total}
          </span>
          <div className="flex-1 h-1.5 rounded-full bg-[var(--secondary)] overflow-hidden">
            <div
              className="h-full rounded-full bg-[var(--accent-gold)] transition-all duration-300"
              style={{
                width: `${Math.round(
                  (chapterProgress.current / chapterProgress.total) * 100
                )}%`,
              }}
            />
          </div>
        </div>
      )}

      {/* Header */}
      <header className="otiya-header">
        <div className="otiya-header-top">
          <div className="otiya-badge-row">
            <span className="otiya-letter-badge">אות {otiya.letter}׳</span>
            <span className="otiya-source-ref">{otiya.ariSourceRef}</span>
          </div>

          <div className="otiya-header-actions">
            <button
              type="button"
              className="share-link-btn"
              onClick={handleWhatsAppShare}
              title="שתף אות זו בוואטסאפ"
            >
              <Share2 size={14} />
              <span>וואטסאפ</span>
            </button>

            <button
              type="button"
              className="share-link-btn"
              onClick={handleCopyOrNativeShare}
              title="העתק קישור ישיר לאות זו"
            >
              <Link2 size={15} />
              <span>{copiedLink ? 'הקישור הועתק ✓' : 'שתף קישור'}</span>
            </button>

            <button
              type="button"
              className={`complete-toggle-btn ${isCompleted ? 'completed' : ''}`}
              onClick={onToggleComplete}
            >
              <Check size={16} />
              <span>{isCompleted ? 'נלמד ✓' : 'סמן כנלמד'}</span>
            </button>
          </div>
        </div>

        <h1 className="otiya-title">{otiya.shortTitle}</h1>
        <p className="otiya-subtitle">{otiya.subtitle}</p>
      </header>

      {/* 1. VISUAL STUDIO — Interactive SVG + Pictorial Illustration */}
      <section className="card visual-studio-card" aria-label="המחשה ויזואלית">
        <div className="card-header-row">
          <div className="card-title-group">
            <Sparkles size={18} className="accent-icon" />
            <h2>המחשה ויזואלית</h2>
          </div>

          <div className="segmented-control" role="tablist" aria-label="מצב תצוגה ויזואלית">
            <button
              type="button"
              role="tab"
              aria-selected={visualMode === 'both'}
              className={visualMode === 'both' ? 'active' : ''}
              onClick={() => setVisualMode('both')}
            >
              <Columns2 size={15} />
              <span>משולב</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={visualMode === 'diagram'}
              className={visualMode === 'diagram' ? 'active' : ''}
              onClick={() => setVisualMode('diagram')}
            >
              <Layers size={15} />
              <span>תרשים אינטראקטיבי</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={visualMode === 'illustration'}
              className={visualMode === 'illustration' ? 'active' : ''}
              onClick={() => setVisualMode('illustration')}
            >
              <ImageIcon size={15} />
              <span>איור תמונתי</span>
            </button>
          </div>
        </div>

        <div className={`visual-grid mode-${visualMode}`}>
          {(visualMode === 'diagram' || visualMode === 'both') && (
            <div className="visual-pane">
              <InteractiveDiagram
                diagramId={otiya.visualDiagramId}
                steps={otiya.diagramSteps}
              />
            </div>
          )}

          {(visualMode === 'illustration' || visualMode === 'both') && (
            <div className="visual-pane illustration-pane">
              <div className="illustration-frame">
                <img
                  src={otiya.illustration.src}
                  alt={otiya.illustration.alt}
                  loading="lazy"
                />
                <button
                  type="button"
                  className="illustration-zoom-btn"
                  onClick={() => setIsLightboxOpen(true)}
                  title="הגדל איור"
                >
                  <Maximize2 size={16} />
                </button>
              </div>
              <p className="illustration-caption">{otiya.illustration.caption}</p>
            </div>
          )}
        </div>
      </section>

      {/* 1.5 QUICK ONE-SENTENCE ESSENCE (Always visible right under visual studio) */}
      <div className="one-sentence-banner" style={{ margin: 0 }}>
        <span className="banner-label">במשפט אחד</span>
        <p>{otiya.simpleExplanation.oneSentence}</p>
      </div>

      {/* STUDY CONTENT TABS (Reduces vertical scroll & makes reading crisp) */}
      <div className="review-tabs-row" role="tablist" aria-label="בחר תצוגת לימוד">
        <button
          type="button"
          role="tab"
          aria-selected={studyTab === 'simple'}
          className={`review-tab-btn ${studyTab === 'simple' ? 'active' : ''}`}
          onClick={() => setStudyTab('simple')}
        >
          <Lightbulb size={16} />
          <span>הסבר פשוט לאדם מהשדה</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={studyTab === 'source'}
          className={`review-tab-btn ${studyTab === 'source' ? 'active' : ''}`}
          onClick={() => setStudyTab('source')}
        >
          <BookOpenText size={16} />
          <span>דברי האר״י וביאור ״אור פנימי״</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={studyTab === 'all'}
          className={`review-tab-btn ${studyTab === 'all' ? 'active' : ''}`}
          onClick={() => setStudyTab('all')}
        >
          <LayoutList size={16} />
          <span>הצג הכל יחד</span>
        </button>
      </div>

      {/* 2. AI SIMPLE EXPLANATION FOR EVERYBODY */}
      {showSimple && (
        <section className="card explanation-card" aria-label="הסבר פשוט לאדם מהשדה">
          <div className="card-header-row">
            <div className="card-title-group">
              <Lightbulb size={18} className="accent-icon" />
              <h2>הסבר מפורט ופשוט לאדם מהשדה</h2>
            </div>
            <span className="ai-badge">ביאור מונגש</span>
          </div>

          {/* Everyday Analogy */}
          <div className="analogy-card">
            <div className="analogy-card-header">
              <Lightbulb size={18} />
              <h3>{otiya.simpleExplanation.everydayAnalogy.title}</h3>
            </div>
            <p>{otiya.simpleExplanation.everydayAnalogy.body}</p>
          </div>

          {/* Step by Step Breakdown */}
          <div className="steps-breakdown">
            <h3 className="subsection-heading">פירוק צעד-אחר-צעד</h3>
            <div className="steps-grid">
              {otiya.simpleExplanation.steps.map((step) => (
                <div key={step.stepNumber} className="step-card">
                  <div className="step-number">{step.stepNumber}</div>
                  <div className="step-content">
                    <h4>{step.heading}</h4>
                    <p>{step.explanation}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="takeaways-box">
            <h3 className="subsection-heading">נקודות מפתח לזכור</h3>
            <ul>
              {otiya.simpleExplanation.keyTakeaways.map((point, i) => (
                <li key={i}>
                  <CheckCircle2 size={17} className="takeaway-icon" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Anti-corporeality reminder */}
          <div className="anti-corporeality-box">
            <ShieldAlert size={20} className="warning-icon" />
            <p>{otiya.simpleExplanation.antiCorporealityNote}</p>
          </div>
        </section>
      )}

      {/* 3. SOURCE TEXT (ARI) & LINKED COMMENTARY (OR PNIMI) */}
      {showSource && (
        <section className="card source-card" aria-label="דברי האר״י וביאור מקושר">
          <div className="card-header-row">
            <div className="card-title-group">
              <BookOpenText size={18} className="accent-icon" />
              <h2>דברי האר״י וביאור ״אור פנימי״ מקושר</h2>
            </div>
            <span className="hint-pill">לחץ על מילה מודגשת לפירוש מהיר</span>
          </div>

          <blockquote className="ari-source-text">
            {otiya.ariText.map((seg, index) =>
              seg.termId ? (
                <button
                  key={index}
                  type="button"
                  className="inline-term-link"
                  onClick={() =>
                    setQuickTermId((prev) => (prev === seg.termId ? null : seg.termId!))
                  }
                  title={`לחץ לפירוש מהיר: ${GLOSSARY[seg.termId]?.term ?? seg.text}`}
                >
                  {seg.text}
                </button>
              ) : (
                <React.Fragment key={index}>{seg.text}</React.Fragment>
              )
            )}
          </blockquote>

          {/* Inline Quick Term Popover (keeps reading flow uninterrupted) */}
          {quickTerm && (
            <div className="inline-term-popover" role="region" aria-label={`פירוש מהיר: ${quickTerm.term}`}>
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <strong className="text-sm text-[var(--accent-gold)]">
                    {quickTerm.term}
                  </strong>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[var(--secondary)] text-[var(--muted-foreground)] font-bold">
                    {quickTerm.category}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setQuickTermId(null)}
                  aria-label="סגור פירוש מהיר"
                  className="w-6 h-6 rounded-md border border-[var(--border)] bg-transparent text-[var(--muted-foreground)] hover:text-[var(--foreground)] grid place-items-center cursor-pointer"
                >
                  <X size={13} />
                </button>
              </div>
              <p className="m-0 text-xs sm:text-sm text-[var(--foreground)] leading-relaxed">
                {quickTerm.shortDef}
              </p>
              {quickTerm.analogy && (
                <p className="m-0 mt-1.5 text-xs text-[var(--text-secondary)] leading-relaxed">
                  <strong className="text-[var(--accent-gold)]">משל קצר: </strong>
                  {quickTerm.analogy}
                </p>
              )}
              <div className="mt-2.5 flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => {
                    const id = quickTerm.id;
                    setQuickTermId(null);
                    onOpenTerm(id);
                  }}
                  className="text-xs font-bold text-[var(--accent-gold)] hover:underline bg-transparent border-0 p-0 cursor-pointer flex items-center gap-1"
                >
                  <BookOpen size={13} />
                  <span>פתח הסבר מלא במילון</span>
                </button>
              </div>
            </div>
          )}

          {/* Linked Commentaries */}
          <div className="commentaries-wrapper">
            <div className="commentary-tabs" role="tablist" aria-label="ביאורים מקושרים לפסוק">
              {otiya.commentaries.map((comm) => (
                <button
                  key={comm.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCommentary?.id === comm.id}
                  className={`commentary-quote-tab ${
                    activeCommentary?.id === comm.id ? 'active' : ''
                  }`}
                  onClick={() => setActiveCommentaryId(comm.id)}
                >
                  ״{comm.quote}״
                </button>
              ))}
            </div>

            {activeCommentary && (
              <div className="commentary-panel">
                <h3 className="commentary-title">{activeCommentary.orPnimiTitle}</h3>
                <p className="commentary-or-pnimi">{activeCommentary.orPnimiText}</p>
                <div className="commentary-plain-box">
                  <strong>ובמילים פשוטות: </strong>
                  <span>{activeCommentary.plainSummary}</span>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 4. RELATED GLOSSARY TERMS */}
      <section className="related-terms-strip" aria-label="מושגים מרכזיים באות זו">
        <span className="strip-label">מושגים באות זו:</span>
        <div className="term-chips">
          {otiya.glossaryIds.map((termId) => {
            const term = GLOSSARY[termId];
            if (!term) return null;
            return (
              <button
                key={termId}
                type="button"
                className="term-chip"
                onClick={() => onOpenTerm(termId)}
              >
                {term.term}
              </button>
            );
          })}
        </div>
      </section>

      {/* 5. PREV / NEXT FOOTER NAVIGATION (with Smart End-of-Part Actions) */}
      <nav className="otiya-footer-nav" aria-label="ניווט בין אותיות">
        {onPrev ? (
          <button type="button" className="nav-step-btn" onClick={onPrev}>
            <ChevronRight size={18} />
            <span>{prevLabel}</span>
          </button>
        ) : (
          <div />
        )}

        {onNext ? (
          <button type="button" className="nav-step-btn primary" onClick={onNext}>
            <span>{nextLabel}</span>
            <ChevronLeft size={18} />
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-2.5">
            {onOpenReview && (
              <button
                type="button"
                className="nav-step-btn"
                onClick={onOpenReview}
              >
                <Award size={17} />
                <span>עבור להסתכלות פנימית וחידון חזרה</span>
              </button>
            )}
            {onNextPart ? (
              <button
                type="button"
                className="nav-step-btn primary"
                onClick={onNextPart}
              >
                <span>{nextPartLabel}</span>
                <ChevronLeft size={18} />
              </button>
            ) : (
              <div className="chapter-end-pill">סיימת את כל ט״ז חלקי הספר! 🎉</div>
            )}
          </div>
        )}
      </nav>

      {/* Lightbox for full-size pictorial illustration */}
      {isLightboxOpen && (
        <div
          className="modal-backdrop lightbox"
          onClick={() => setIsLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setIsLightboxOpen(false)}
              aria-label="סגור תמונה"
            >
              <X size={22} />
            </button>
            <img src={otiya.illustration.src} alt={otiya.illustration.alt} />
            <p>{otiya.illustration.caption}</p>
          </div>
        </div>
      )}
    </article>
  );
};
