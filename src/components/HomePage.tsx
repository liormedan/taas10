import React from 'react';
import {
  Sparkles,
  Play,
  ArrowLeft,
  BookOpen,
  Search,
  Layers,
  Eye,
  Lightbulb,
  BookOpenText,
  CheckCircle2,
  Award,
} from 'lucide-react';
import { FOUR_GATES, PARTS_META } from '../data/catalog';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

export interface LastVisitedRecord {
  partId: string;
  chId: string;
  otId: string;
  partLabel: string;
  partTitle: string;
  otiyaTitle: string;
}

interface HomePageProps {
  completedIds: string[];
  lastVisited: LastVisitedRecord | null;
  onStartPart: (partId: string) => void;
  onContinueLast: () => void;
  onOpenReview: (partId: string) => void;
  onOpenSearch: () => void;
  onOpenGlossary: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  completedIds,
  lastVisited,
  onStartPart,
  onContinueLast,
  onOpenReview,
  onOpenSearch,
  onOpenGlossary,
}) => {
  const totalCompleted = completedIds.length;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-7">
      {/* Hero Banner */}
      <Card className="p-6 sm:p-8 relative overflow-hidden border-[var(--border-gold)] bg-gradient-to-bl from-[var(--bg-highlight-strong)] via-[var(--card)] to-[var(--card)]">
        <div className="flex flex-col gap-4 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="gold" className="gap-1.5 px-3 py-1">
              <Sparkles size={13} />
              <span>כל ט״ז חלקי הספר זמינים במלואם</span>
            </Badge>
            {totalCompleted > 0 && (
              <Badge variant="success" className="gap-1.5 px-3 py-1">
                <CheckCircle2 size={13} />
                <span>השלמת {totalCompleted} אותיות עד כה</span>
              </Badge>
            )}
          </div>

          <h1
            className="m-0 text-2xl sm:text-4xl font-extrabold text-[var(--foreground)] leading-tight"
            style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
          >
            תלמוד עשר הספירות — פשוט, ויזואלי וברור לכל אדם
          </h1>

          <p className="m-0 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            לימוד מודרך של כל ט״ז חלקי הספר על פי האר״י הקדוש ובעל הסולם (״אור פנימי״).
            לכל אות מצורפים תרשים מונפש צעד־אחר־צעד, איור אמנותי, הסבר פשוט עם משל מהחיים ומילון מושגים לחיץ.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button
              type="button"
              variant="default"
              size="lg"
              onClick={() => onStartPart('part-1')}
              className="gap-2 font-bold"
            >
              <Play size={17} />
              <span>התחל מחלק א׳ (למתחילים)</span>
            </Button>

            {lastVisited && (
              <Button
                type="button"
                variant="gold"
                size="lg"
                onClick={onContinueLast}
                className="gap-2"
              >
                <ArrowLeft size={16} />
                <span>
                  המשך מאיפה שעצרת: {lastVisited.partLabel} — {lastVisited.partTitle}
                </span>
              </Button>
            )}

            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={onOpenSearch}
              className="gap-2"
            >
              <Search size={16} />
              <span>חיפוש מהיר</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={onOpenGlossary}
              className="gap-2"
            >
              <BookOpen size={16} />
              <span>מילון מושגים</span>
            </Button>
          </div>
        </div>
      </Card>

      {/* 3-Step Method Strip */}
      <section aria-label="איך לומדים באתר" className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <Card className="p-4 flex items-start gap-3">
          <div className="shrink-0 w-9 h-9 rounded-xl bg-[var(--bg-highlight)] border border-[var(--border-gold)] grid place-items-center text-[var(--accent-gold)]">
            <Eye size={18} />
          </div>
          <div>
            <h2 className="m-0 text-sm font-bold text-[var(--foreground)]">1. רואים את התמונה</h2>
            <p className="m-0 mt-1 text-xs text-[var(--muted-foreground)] leading-relaxed">
              כל אות נפתחת בתרשים אינטראקטיבי מונפש בן 3 שלבים + איור תמונתי שממחיש את המהלך הרוחני.
            </p>
          </div>
        </Card>

        <Card className="p-4 flex items-start gap-3">
          <div className="shrink-0 w-9 h-9 rounded-xl bg-[var(--bg-highlight)] border border-[var(--border-gold)] grid place-items-center text-[var(--accent-gold)]">
            <Lightbulb size={18} />
          </div>
          <div>
            <h2 className="m-0 text-sm font-bold text-[var(--foreground)]">2. מבינים במילים פשוטות</h2>
            <p className="m-0 mt-1 text-xs text-[var(--muted-foreground)] leading-relaxed">
              תקציר במשפט אחד, משל מהחיים, פירוק צעד־אחר־צעד ואזהרה מגשמיות — מונגש לאדם מהשדה.
            </p>
          </div>
        </Card>

        <Card className="p-4 flex items-start gap-3">
          <div className="shrink-0 w-9 h-9 rounded-xl bg-[var(--bg-highlight)] border border-[var(--border-gold)] grid place-items-center text-[var(--accent-gold)]">
            <BookOpenText size={18} />
          </div>
          <div>
            <h2 className="m-0 text-sm font-bold text-[var(--foreground)]">3. מעמיקים במקור ומתרגלים</h2>
            <p className="m-0 mt-1 text-xs text-[var(--muted-foreground)] leading-relaxed">
              דברי האר״י עם מושגים לחיצים, ביאור ״אור פנימי״ מקושר וחידון חזרה בסוף כל חלק.
            </p>
          </div>
        </Card>
      </section>

      {/* 4-Gates Visual Roadmap of All 16 Parts */}
      <section aria-label="מפת ט״ז חלקי הספר" className="flex flex-col gap-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers size={20} className="text-[var(--accent-gold)]" />
            <h2 className="m-0 text-xl font-extrabold text-[var(--foreground)]">
              מפת הספר — כל ט״ז החלקים בארבעה שערים
            </h2>
          </div>
          <Badge variant="secondary">16/16 חלקים פתוחים</Badge>
        </div>

        <div className="flex flex-col gap-5">
          {FOUR_GATES.map((gate) => {
            const gateParts = PARTS_META.filter((p) =>
              gate.partNumbers.includes(p.partNumber)
            );
            return (
              <Card key={gate.id} className="p-5 flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 border-b border-[var(--border)] pb-3">
                  <div className="flex items-center gap-2.5">
                    <Badge variant="gold" className="shrink-0">
                      {gate.label}
                    </Badge>
                    <h3 className="m-0 text-base sm:text-lg font-bold text-[var(--foreground)]">
                      {gate.title}
                    </h3>
                  </div>
                  <p className="m-0 text-xs text-[var(--muted-foreground)]">
                    {gate.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {gateParts.map((part) => {
                    const partPrefix = `p${part.partNumber}-`;
                    const partDoneCount = completedIds.filter((id) =>
                      id.startsWith(partPrefix)
                    ).length;

                    return (
                      <div
                        key={part.id}
                        className="group rounded-xl border border-[var(--border)] bg-[var(--secondary)]/35 hover:border-[var(--border-gold)] hover:bg-[var(--bg-highlight)]/60 transition-all p-3.5 flex flex-col justify-between gap-3"
                      >
                        <button
                          type="button"
                          onClick={() => onStartPart(part.id)}
                          className="text-right bg-transparent border-0 p-0 cursor-pointer flex flex-col gap-1.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-extrabold text-[var(--accent-gold)]">
                              {part.hebrewNumber}
                            </span>
                            {partDoneCount > 0 && (
                              <Badge variant="success" className="text-[10px] px-2 py-0">
                                {partDoneCount} נלמדו
                              </Badge>
                            )}
                          </div>
                          <div className="text-sm font-bold text-[var(--foreground)] group-hover:text-[var(--accent-gold)] transition-colors">
                            {part.title}
                          </div>
                          <p className="m-0 text-xs text-[var(--muted-foreground)] leading-snug line-clamp-2">
                            {part.subtitle}
                          </p>
                        </button>

                        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border)]/60">
                          <button
                            type="button"
                            onClick={() => onStartPart(part.id)}
                            className="text-xs font-bold text-[var(--accent-gold)] hover:underline bg-transparent border-0 p-0 cursor-pointer flex items-center gap-1"
                          >
                            <span>פתח לימוד</span>
                            <ArrowLeft size={13} />
                          </button>

                          {part.hasReviewLab && (
                            <button
                              type="button"
                              onClick={() => onOpenReview(part.id)}
                              className="text-[11px] text-[var(--muted-foreground)] hover:text-[var(--foreground)] bg-transparent border-0 p-0 cursor-pointer flex items-center gap-1"
                              title={`הסתכלות פנימית וחידון — ${part.hebrewNumber}`}
                            >
                              <Award size={12} />
                              <span>סיכום וחידון</span>
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
};
