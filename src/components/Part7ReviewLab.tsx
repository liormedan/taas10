import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Award,
  CheckCircle2,
  XCircle,
  RotateCcw,
  BookOpen,
  HelpCircle,
  Loader2,
} from 'lucide-react';
import { PartReviewData } from '../data/types';
import { loadPartReview } from '../data/parts/loader';

interface Part7ReviewLabProps {
  partId?: string;
}

export const Part7ReviewLab: React.FC<Part7ReviewLabProps> = ({
  partId = 'part-7',
}) => {
  const [content, setContent] = useState<PartReviewData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'histaklut' | 'quiz'>('histaklut');
  const [answers, setAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setActiveTab('histaklut');
    setAnswers({});
    loadPartReview(partId).then((data) => {
      if (!cancelled) {
        setContent(data);
        setIsLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [partId]);

  if (isLoading || !content) {
    return (
      <article className="otiya-document">
        <section className="card" style={{ padding: '48px 24px', textAlign: 'center' }}>
          <Loader2
            size={28}
            className="animate-spin mx-auto mb-3 text-[var(--accent-gold)]"
          />
          <p className="m-0 text-sm text-[var(--muted-foreground)]">
            טוען את תמצית ההסתכלות הפנימית וחידון החזרה...
          </p>
        </section>
      </article>
    );
  }

  const answeredCount = Object.keys(answers).length;
  const correctCount = content.questions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    if (answers[questionId] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleResetQuiz = () => {
    setAnswers({});
  };

  return (
    <article className="otiya-document">
      <header className="otiya-header">
        <div className="otiya-badge-row">
          <span className="otiya-letter-badge">סיכום ותרגול</span>
          <span className="otiya-source-ref">{content.partSubtitle}</span>
        </div>
        <h1 className="otiya-title">
          הסתכלות פנימית וחידון חזרה — {content.partLabel}
        </h1>
        <p className="otiya-subtitle">
          מבט-על פשוט על 5 עמודי התווך של {content.partLabel}, ולאחריו חידון אינטראקטיבי המבוסס על לוח השאלות והתשובות.
        </p>
      </header>

      {/* Mode Switcher */}
      <div className="review-tabs-row" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'histaklut'}
          className={`review-tab-btn ${activeTab === 'histaklut' ? 'active' : ''}`}
          onClick={() => setActiveTab('histaklut')}
        >
          <BookOpen size={17} />
          <span>הסתכלות פנימית — מבט-על (5 עקרונות)</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'quiz'}
          className={`review-tab-btn ${activeTab === 'quiz' ? 'active' : ''}`}
          onClick={() => setActiveTab('quiz')}
        >
          <HelpCircle size={17} />
          <span>חידון חזרה אינטראקטיבי ({content.questions.length} שאלות)</span>
        </button>
      </div>

      {/* TAB 1: HISTAKLUT PNIMIT SUMMARY */}
      {activeTab === 'histaklut' && (
        <section className="card">
          <div className="card-header-row">
            <div className="card-title-group">
              <Sparkles size={18} className="accent-icon" />
              <h2>תמצית ״הסתכלות פנימית״ ל{content.partLabel} במילים פשוטות</h2>
            </div>
            <span className="ai-badge">מבט-על מונגש</span>
          </div>

          <div className="pillars-list">
            {content.pillars.map((pillar) => (
              <div key={pillar.number} className="pillar-card">
                <div className="pillar-num">{pillar.number}</div>
                <div className="pillar-body">
                  <h3>{pillar.title}</h3>
                  <p className="pillar-core">{pillar.coreIdea}</p>
                  <div className="pillar-practical">
                    <strong>נקודה לחיים: </strong>
                    <span>{pillar.practicalTakeaway}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="review-cta-row">
            <button
              type="button"
              className="nav-step-btn primary"
              onClick={() => setActiveTab('quiz')}
            >
              <Award size={18} />
              <span>עבור לחידון החזרה ובדוק את הידע שלך</span>
            </button>
          </div>
        </section>
      )}

      {/* TAB 2: INTERACTIVE QUIZ */}
      {activeTab === 'quiz' && (
        <section className="card">
          <div className="card-header-row">
            <div className="card-title-group">
              <Award size={18} className="accent-icon" />
              <h2>חידון חזרה — לוח השאלות של {content.partLabel}</h2>
            </div>

            <div className="quiz-score-bar">
              <span className="ai-badge">
                ציון: {correctCount} / {content.questions.length}
              </span>
              {answeredCount > 0 && (
                <button
                  type="button"
                  className="share-link-btn"
                  onClick={handleResetQuiz}
                >
                  <RotateCcw size={14} />
                  <span>אפס חידון</span>
                </button>
              )}
            </div>
          </div>

          <div className="quiz-questions-list">
            {content.questions.map((q, qIdx) => {
              const selected = answers[q.id];
              const isAnswered = selected !== undefined;
              const isCorrect = selected === q.correctIndex;

              return (
                <div key={q.id} className="quiz-question-card">
                  <h3 className="quiz-q-title">
                    <span className="quiz-q-num">{qIdx + 1}.</span> {q.question}
                  </h3>

                  <div className="quiz-options-grid">
                    {q.options.map((opt, optIdx) => {
                      let stateClass = '';
                      if (isAnswered) {
                        if (optIdx === q.correctIndex) stateClass = 'correct';
                        else if (optIdx === selected) stateClass = 'wrong';
                      }
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          disabled={isAnswered}
                          className={`quiz-option-btn ${stateClass}`}
                          onClick={() => handleSelectOption(q.id, optIdx)}
                        >
                          <span className="quiz-opt-letter">
                            {['א', 'ב', 'ג', 'ד'][optIdx]}
                          </span>
                          <span>{opt}</span>
                          {isAnswered && optIdx === q.correctIndex && (
                            <CheckCircle2 size={17} className="opt-status-icon" />
                          )}
                          {isAnswered &&
                            optIdx === selected &&
                            optIdx !== q.correctIndex && (
                              <XCircle size={17} className="opt-status-icon" />
                            )}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div
                      className={`quiz-feedback-box ${
                        isCorrect ? 'is-correct' : 'is-wrong'
                      }`}
                    >
                      <strong>
                        {isCorrect ? 'תשובה נכונה! ' : 'לא מדויק — '}
                      </strong>
                      <span>{q.explanation}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </article>
  );
};
