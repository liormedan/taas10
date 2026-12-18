import { useState, useEffect } from 'react';
import {
  BookOpen,
  Sun,
  Moon,
  Menu,
  X,
  CheckCircle2,
  Circle,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Layers,
  Award,
  Loader2,
  Search,
  Home,
  Maximize2,
  Minimize2,
  Check,
  ListTree,
} from 'lucide-react';
import { PARTS_META, FOUR_GATES } from './data/catalog';
import { loadPartChapters } from './data/parts/loader';
import { ChapterData } from './data/types';
import { OtiyaView } from './components/OtiyaView';
import { GlossaryModal } from './components/GlossaryModal';
import { Part7ReviewLab } from './components/Part7ReviewLab';
import { HomePage, LastVisitedRecord } from './components/HomePage';
import { SearchModal } from './components/SearchModal';
import { Button } from './components/ui/button';
import { Card } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Progress } from './components/ui/progress';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from './components/ui/accordion';
import { cn } from './lib/utils';

const STORAGE_THEME_KEY = 'taas10-theme';
const STORAGE_PROGRESS_KEY = 'taas10-completed-otiyot';
const STORAGE_LAST_VISITED_KEY = 'taas10-last-visited';
const STORAGE_FONT_SCALE_KEY = 'taas10-font-scale';

type FontScale = 'normal' | 'large' | 'xlarge';

interface ParsedHash {
  isHome: boolean;
  partIdx: number;
  chId: string | null;
  otId: string | null;
  isReview: boolean;
}

function parseHashRoute(): ParsedHash {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw || raw === 'home') {
    return { isHome: true, partIdx: 0, chId: null, otId: null, isReview: false };
  }
  const [partId, chId, otId] = raw.split('/');
  const partIdx = PARTS_META.findIndex((p) => p.id === partId && p.available);
  if (partIdx !== -1) {
    if (chId === 'review') {
      return { isHome: false, partIdx, chId: null, otId: null, isReview: true };
    }
    return {
      isHome: false,
      partIdx,
      chId: chId ?? null,
      otId: otId ?? null,
      isReview: false,
    };
  }
  return { isHome: true, partIdx: 0, chId: null, otId: null, isReview: false };
}

export function App() {
  const initialRoute = parseHashRoute();
  const [isHomeMode, setIsHomeMode] = useState(initialRoute.isHome);
  const [selectedPartIndex, setSelectedPartIndex] = useState(
    initialRoute.partIdx
  );
  const [selectedChapterIndex, setSelectedChapterIndex] = useState(0);
  const [selectedOtiyaIndex, setSelectedOtiyaIndex] = useState(0);
  const [pendingRoute, setPendingRoute] = useState<{
    chId: string | null;
    otId: string | null;
  }>({ chId: initialRoute.chId, otId: initialRoute.otId });
  const [isReviewMode, setIsReviewMode] = useState(initialRoute.isReview);

  // Dynamic lazy-loaded chapters for the active part
  const [chapters, setChapters] = useState<ChapterData[]>([]);
  const [isLoadingPart, setIsLoadingPart] = useState(!initialRoute.isHome);

  // All chapters start COLLAPSED by default; clicking a chapter opens its sub-items
  const [openChapters, setOpenChapters] = useState<string[]>([]);
  // 16-parts switcher accordion starts collapsed by default too (clean sidebar)
  const [openPartsSection, setOpenPartsSection] = useState<string>('');

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem(STORAGE_THEME_KEY);
    return saved === 'light' ? 'light' : 'dark';
  });
  const [fontScale, setFontScale] = useState<FontScale>(() => {
    const saved = localStorage.getItem(STORAGE_FONT_SCALE_KEY);
    if (saved === 'large' || saved === 'xlarge') return saved;
    return 'normal';
  });
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_PROGRESS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [lastVisited, setLastVisited] = useState<LastVisitedRecord | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LAST_VISITED_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedTermId, setSelectedTermId] = useState<string | null>(null);

  const activePart = PARTS_META[selectedPartIndex] ?? PARTS_META[0];
  const hasReviewLab = Boolean(activePart.hasReviewLab);
  const prevPart =
    selectedPartIndex > 0 ? PARTS_META[selectedPartIndex - 1] : null;
  const nextPart =
    selectedPartIndex < PARTS_META.length - 1
      ? PARTS_META[selectedPartIndex + 1]
      : null;

  // Lazy load chapters whenever activePart changes (when not on Home)
  useEffect(() => {
    if (isHomeMode) return;
    let cancelled = false;
    setIsLoadingPart(true);
    loadPartChapters(activePart.id).then((loaded) => {
      if (cancelled) return;
      setChapters(loaded);
      if (loaded.length > 0) {
        let chIdx = 0;
        let otIdx = 0;
        if (pendingRoute.chId) {
          const foundCh = loaded.findIndex((c) => c.id === pendingRoute.chId);
          if (foundCh !== -1) {
            chIdx = foundCh;
            if (pendingRoute.otId) {
              const foundOt = loaded[chIdx].otiyot.findIndex(
                (o) => o.id === pendingRoute.otId
              );
              if (foundOt !== -1) otIdx = foundOt;
            }
          }
        }
        setSelectedChapterIndex(chIdx);
        setSelectedOtiyaIndex(otIdx);
      } else {
        setSelectedChapterIndex(0);
        setSelectedOtiyaIndex(0);
      }
      setIsLoadingPart(false);
    });
    return () => {
      cancelled = true;
    };
  }, [isHomeMode, activePart.id, pendingRoute.chId, pendingRoute.otId]);

  const activeChapter = chapters[selectedChapterIndex] ?? chapters[0];
  const currentOtiya =
    activeChapter?.otiyot[selectedOtiyaIndex] ?? activeChapter?.otiyot[0];

  const flatItems = chapters.flatMap((chapter, chIdx) =>
    chapter.otiyot.map((otiya, otIdx) => ({
      chIdx,
      otIdx,
      chapter,
      otiya,
    }))
  );

  const currentFlatIndex = flatItems.findIndex(
    (item) =>
      item.chIdx === selectedChapterIndex && item.otIdx === selectedOtiyaIndex
  );
  const prevItem = currentFlatIndex > 0 ? flatItems[currentFlatIndex - 1] : null;
  const nextItem =
    currentFlatIndex < flatItems.length - 1
      ? flatItems[currentFlatIndex + 1]
      : null;

  const totalOtiyotCount = flatItems.length;
  const completedCount = flatItems.filter((item) =>
    completedIds.includes(item.otiya.id)
  ).length;
  const progressPercent =
    totalOtiyotCount > 0
      ? Math.round((completedCount / totalOtiyotCount) * 100)
      : 0;

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-font-scale', fontScale);
    localStorage.setItem(STORAGE_FONT_SCALE_KEY, fontScale);
  }, [fontScale]);

  const cycleFontScale = (dir: 1 | -1) => {
    const order: FontScale[] = ['normal', 'large', 'xlarge'];
    const idx = order.indexOf(fontScale);
    const nextIdx = Math.min(order.length - 1, Math.max(0, idx + dir));
    setFontScale(order[nextIdx]);
  };

  useEffect(() => {
    localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(completedIds));
  }, [completedIds]);

  // Sync URL hash, lastVisited, and dynamic document.title
  useEffect(() => {
    if (isHomeMode) {
      if (window.location.hash && window.location.hash !== '#/') {
        window.history.replaceState(null, '', '#/');
      }
      document.title = 'תלמוד עשר הספירות — לימוד ויזואלי ופשוט על פי האר״י';
      return;
    }
    if (!activePart || isLoadingPart) return;
    if (isReviewMode && hasReviewLab) {
      const targetHash = `#/${activePart.id}/review`;
      if (window.location.hash !== targetHash) {
        window.history.replaceState(null, '', targetHash);
      }
      document.title = `הסתכלות פנימית וחידון — ${activePart.hebrewNumber} | תלמוד עשר הספירות`;
      return;
    }
    if (!activeChapter || !currentOtiya) return;
    const targetHash = `#/${activePart.id}/${activeChapter.id}/${currentOtiya.id}`;
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }
    document.title = `${activePart.hebrewNumber} ${activeChapter.numberLabel} אות ${currentOtiya.letter}׳ — ${currentOtiya.shortTitle} | תלמוד עשר הספירות`;

    const record: LastVisitedRecord = {
      partId: activePart.id,
      chId: activeChapter.id,
      otId: currentOtiya.id,
      partLabel: activePart.hebrewNumber,
      partTitle: activePart.title,
      otiyaTitle: currentOtiya.shortTitle,
    };
    setLastVisited(record);
    try {
      localStorage.setItem(STORAGE_LAST_VISITED_KEY, JSON.stringify(record));
    } catch {
      // ignore storage quota
    }
  }, [
    isHomeMode,
    activePart,
    activeChapter,
    currentOtiya,
    isReviewMode,
    hasReviewLab,
    isLoadingPart,
  ]);

  useEffect(() => {
    const onHashChange = () => {
      const route = parseHashRoute();
      setIsHomeMode(route.isHome);
      if (!route.isHome) {
        setSelectedPartIndex(route.partIdx);
        setPendingRoute({ chId: route.chId, otId: route.otId });
        setIsReviewMode(route.isReview);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Keyboard shortcuts: Ctrl/Cmd+K for Search, ArrowRight/ArrowLeft for Prev/Next Otiya (RTL)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
        return;
      }
      if (isHomeMode || isReviewMode || searchOpen || glossaryOpen) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowRight' && prevItem) {
        e.preventDefault();
        setSelectedChapterIndex(prevItem.chIdx);
        setSelectedOtiyaIndex(prevItem.otIdx);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (e.key === 'ArrowLeft' && nextItem) {
        e.preventDefault();
        setSelectedChapterIndex(nextItem.chIdx);
        setSelectedOtiyaIndex(nextItem.otIdx);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isHomeMode, isReviewMode, searchOpen, glossaryOpen, prevItem, nextItem]);

  const handleGoHome = () => {
    setIsHomeMode(true);
    setIsReviewMode(false);
    setIsSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectPartById = (partId: string, openReview = false) => {
    const idx = PARTS_META.findIndex((p) => p.id === partId && p.available);
    if (idx === -1) return;
    setIsHomeMode(false);
    setSelectedPartIndex(idx);
    setPendingRoute({ chId: null, otId: null });
    setSelectedChapterIndex(0);
    setSelectedOtiyaIndex(0);
    setIsReviewMode(openReview);
    // Keep chapters collapsed by default when switching parts
    setOpenChapters([]);
    setOpenPartsSection('');
    setIsSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectPart = (partIdx: number) => {
    const targetPart = PARTS_META[partIdx];
    if (!targetPart || !targetPart.available) return;
    handleSelectPartById(targetPart.id, false);
  };

  const handleContinueLast = () => {
    if (!lastVisited) {
      handleSelectPartById('part-1');
      return;
    }
    const idx = PARTS_META.findIndex(
      (p) => p.id === lastVisited.partId && p.available
    );
    if (idx === -1) {
      handleSelectPartById('part-1');
      return;
    }
    setIsHomeMode(false);
    setSelectedPartIndex(idx);
    setPendingRoute({ chId: lastVisited.chId, otId: lastVisited.otId });
    setIsReviewMode(false);
    setOpenChapters([]);
    setIsSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectPosition = (chIdx: number, otIdx: number) => {
    setSelectedChapterIndex(chIdx);
    setSelectedOtiyaIndex(otIdx);
    setIsReviewMode(false);
    setIsSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleComplete = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleOpenTerm = (termId: string) => {
    setSelectedTermId(termId || null);
    setGlossaryOpen(true);
  };

  return (
    <div className="app-shell min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      {/* Top Navbar (shadcn styled) */}
      <header className="top-navbar">
        <div className="navbar-right">
          {!isHomeMode && (
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="mobile-menu-btn"
              onClick={() => setIsSidebarOpen((v) => !v)}
              aria-label="פתח תפריט לימוד"
            >
              {isSidebarOpen ? <X size={18} /> : <Menu size={18} />}
            </Button>
          )}

          <button
            type="button"
            onClick={handleGoHome}
            className="brand-block bg-transparent border-0 p-0 text-right cursor-pointer hover:opacity-90 transition-opacity"
            title="חזרה לדף השער ומפת הספר"
          >
            <div className="brand-emblem" aria-hidden="true">
              <Sparkles size={18} />
            </div>
            <div>
              <div className="brand-title">תלמוד עשר הספירות</div>
              <div className="brand-subtitle">לימוד ויזואלי ופשוט על פי האר״י הקדוש</div>
            </div>
          </button>
        </div>

        <div className="navbar-left">
          {!isHomeMode && (
            <Button
              type="button"
              variant="outline"
              size="default"
              onClick={handleGoHome}
              title="מפת ט״ז חלקי הספר"
              className="hidden sm:inline-flex"
            >
              <Home size={15} />
              <span>מפת הספר</span>
            </Button>
          )}

          <Button
            type="button"
            variant="outline"
            size="default"
            onClick={() => setSearchOpen(true)}
            title="חיפוש מהיר בחלקים ובמילון (Ctrl+K)"
          >
            <Search size={15} />
            <span className="hidden sm:inline">חיפוש</span>
            <kbd className="hidden md:inline-block text-[10px] px-1.5 py-0.5 rounded bg-[var(--secondary)] text-[var(--muted-foreground)] border border-[var(--border)]">
              Ctrl+K
            </kbd>
          </Button>

          {/* Font Size Control (א- / א+) */}
          <div
            className="inline-flex items-center rounded-lg border border-[var(--border)] bg-[var(--secondary)]/50 p-0.5"
            role="group"
            aria-label="גודל גופן לקריאה"
          >
            <button
              type="button"
              onClick={() => cycleFontScale(-1)}
              disabled={fontScale === 'normal'}
              title="הקטן גופן"
              className="px-2 py-1 text-xs font-bold text-[var(--foreground)] disabled:opacity-35 hover:text-[var(--accent-gold)] bg-transparent border-0 cursor-pointer"
            >
              א-
            </button>
            <button
              type="button"
              onClick={() => cycleFontScale(1)}
              disabled={fontScale === 'xlarge'}
              title="הגדל גופן"
              className="px-2 py-1 text-sm font-extrabold text-[var(--foreground)] disabled:opacity-35 hover:text-[var(--accent-gold)] bg-transparent border-0 cursor-pointer"
            >
              א+
            </button>
          </div>

          {!isHomeMode && (
            <Button
              type="button"
              variant={isFocusMode ? 'gold' : 'outline'}
              size="default"
              onClick={() => setIsFocusMode((v) => !v)}
              title={isFocusMode ? 'צא ממצב מיקוד והצג תפריט' : 'מצב מיקוד — הסתר תפריט לקריאה נקייה'}
              className="hidden lg:inline-flex"
            >
              {isFocusMode ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
              <span>{isFocusMode ? 'הצג תפריט' : 'מיקוד'}</span>
            </Button>
          )}

          <Button
            type="button"
            variant="gold"
            size="default"
            onClick={() => {
              setSelectedTermId(null);
              setGlossaryOpen(true);
            }}
          >
            <BookOpen size={16} />
            <span className="hidden sm:inline">מילון מושגים</span>
          </Button>

          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            title={theme === 'dark' ? 'מעבר למצב יום' : 'מעבר למצב לילה'}
            aria-label={theme === 'dark' ? 'מעבר למצב יום' : 'מעבר למצב לילה'}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </Button>
        </div>
      </header>

      {/* Main View: Home Page OR Study Workspace */}
      {isHomeMode ? (
        <main>
          <HomePage
            completedIds={completedIds}
            lastVisited={lastVisited}
            onStartPart={(partId) => handleSelectPartById(partId, false)}
            onContinueLast={handleContinueLast}
            onOpenReview={(partId) => handleSelectPartById(partId, true)}
            onOpenSearch={() => setSearchOpen(true)}
            onOpenGlossary={() => {
              setSelectedTermId(null);
              setGlossaryOpen(true);
            }}
          />
        </main>
      ) : (
        <div className={cn('workspace-grid', isFocusMode && 'focus-mode')}>
          {isSidebarOpen && (
            <div
              className="sidebar-mobile-backdrop"
              onClick={() => setIsSidebarOpen(false)}
            />
          )}

          {/* Right Sidebar: Top Part Switcher (4 Gates) + Collapsed-by-Default Chapters */}
          <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`} aria-label="תוכן עניינים">
            {/* 1. TOP QUICK PART SWITCHER (All 16 Parts grouped by 4 Gates) */}
            <Card className="p-3.5 flex flex-col gap-2.5 border-[var(--border-gold)]/70">
              <div className="flex items-center justify-between gap-1.5">
                <button
                  type="button"
                  onClick={handleGoHome}
                  className="text-[11px] font-bold text-[var(--muted-foreground)] hover:text-[var(--accent-gold)] bg-transparent border-0 p-0 cursor-pointer flex items-center gap-1"
                >
                  <Home size={13} />
                  <span>מפת הספר</span>
                </button>
                <div className="flex items-center gap-1">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={!prevPart}
                    onClick={() => prevPart && handleSelectPart(selectedPartIndex - 1)}
                    title={prevPart ? `עבור אל ${prevPart.hebrewNumber}` : 'זהו החלק הראשון'}
                    className="h-7 px-2 text-[11px] gap-0.5"
                  >
                    <ChevronRight size={13} />
                    <span>הקודם</span>
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={!nextPart}
                    onClick={() => nextPart && handleSelectPart(selectedPartIndex + 1)}
                    title={nextPart ? `עבור אל ${nextPart.hebrewNumber}` : 'זהו החלק האחרון'}
                    className="h-7 px-2 text-[11px] gap-0.5"
                  >
                    <span>הבא</span>
                    <ChevronLeft size={13} />
                  </Button>
                </div>
              </div>

              <Accordion
                type="single"
                collapsible
                value={openPartsSection}
                onValueChange={setOpenPartsSection}
              >
                <AccordionItem value="all-16-parts" className="border-[var(--border-gold)]/50 bg-[var(--bg-highlight)]/45">
                  <AccordionTrigger className="px-3 py-2.5">
                    <div className="flex items-center gap-2 min-w-0 flex-1 text-right">
                      <Layers size={15} className="text-[var(--accent-gold)] shrink-0" />
                      <div className="min-w-0 flex-1">
                        <div className="text-[10px] font-bold text-[var(--accent-gold)]">
                          החלף חלק (ט״ז חלקים ב־4 שערים)
                        </div>
                        <div className="text-xs font-extrabold text-[var(--foreground)] truncate">
                          {activePart.hebrewNumber}: {activePart.title}
                        </div>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-2 pt-1 pb-2 max-h-[55vh] overflow-y-auto">
                    <div className="flex flex-col gap-3">
                      {FOUR_GATES.map((gate) => {
                        const gateParts = PARTS_META.filter((p) =>
                          gate.partNumbers.includes(p.partNumber)
                        );
                        return (
                          <div key={gate.id} className="flex flex-col gap-1">
                            <div className="text-[10px] font-extrabold text-[var(--accent-gold)] px-1.5 pt-1">
                              {gate.label} — {gate.title}
                            </div>
                            {gateParts.map((part) => {
                              const idx = PARTS_META.findIndex((p) => p.id === part.id);
                              const isCurrent = idx === selectedPartIndex;
                              return (
                                <button
                                  key={part.id}
                                  type="button"
                                  className={cn(
                                    'w-full text-right px-2.5 py-2 rounded-lg border transition-all cursor-pointer',
                                    isCurrent
                                      ? 'border-[var(--border-gold)] bg-[var(--bg-highlight-strong)] shadow-sm'
                                      : 'border-transparent bg-[var(--secondary)]/45 hover:border-[var(--border-gold)]/50 hover:bg-[var(--bg-highlight)]'
                                  )}
                                  onClick={() => handleSelectPart(idx)}
                                >
                                  <div className="flex items-center gap-1.5 text-xs">
                                    <span className="font-extrabold text-[var(--accent-gold)] shrink-0">
                                      {part.hebrewNumber}
                                    </span>
                                    <strong className="text-[var(--foreground)] truncate">
                                      {part.title}
                                    </strong>
                                    {isCurrent && (
                                      <Badge variant="success" className="mr-auto text-[10px] px-1.5 py-0">
                                        כאן
                                      </Badge>
                                    )}
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        );
                      })}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </Card>

            {/* 2. PROGRESS CARD */}
            <Card className="p-3.5">
              <div className="flex items-center justify-between text-xs font-medium text-[var(--muted-foreground)] mb-2">
                <span>התקדמות ב{activePart.hebrewNumber}</span>
                <strong className="text-[var(--accent-gold)] font-bold">
                  {completedCount}/{totalOtiyotCount} אותיות
                </strong>
              </div>
              <Progress value={progressPercent} />
            </Card>

            {/* 3. ACTIVE PART & COLLAPSIBLE CHAPTERS ACCORDION (All Closed by Default) */}
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <Badge variant="gold">{activePart.hebrewNumber}</Badge>
                <h2 className="m-0 text-sm font-bold text-[var(--foreground)] leading-snug">
                  פרקי {activePart.title}
                </h2>
              </div>

              {isLoadingPart ? (
                <div className="py-6 text-center text-xs text-[var(--muted-foreground)] flex flex-col items-center gap-2">
                  <Loader2 size={20} className="animate-spin text-[var(--accent-gold)]" />
                  <span>טוען פרקי {activePart.hebrewNumber}...</span>
                </div>
              ) : (
                <Accordion
                  type="multiple"
                  value={openChapters}
                  onValueChange={setOpenChapters}
                  className="flex flex-col gap-2"
                >
                  {chapters.map((chapter, chIdx) => {
                    const chapterDoneCount = chapter.otiyot.filter((o) =>
                      completedIds.includes(o.id)
                    ).length;
                    const isCurrentChapter =
                      !isReviewMode && chIdx === selectedChapterIndex;

                    return (
                      <AccordionItem
                        key={chapter.id}
                        value={chapter.id}
                        className={cn(
                          isCurrentChapter && 'border-[var(--border-gold)] bg-[var(--bg-highlight)]/60'
                        )}
                      >
                        <AccordionTrigger>
                          <div className="flex flex-col min-w-0 flex-1 text-right">
                            <span className="flex items-center gap-1.5 text-[11px] font-extrabold text-[var(--accent-gold)]">
                              <span>{chapter.numberLabel}</span>
                              {isCurrentChapter && (
                                <span
                                  className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--accent-gold)]"
                                  title="הפרק הנוכחי"
                                />
                              )}
                            </span>
                            <span className="text-[13px] font-bold text-[var(--foreground)] truncate">
                              {chapter.title}
                            </span>
                          </div>
                          <Badge variant="secondary" className="text-[11px] px-2 py-0">
                            {chapterDoneCount}/{chapter.otiyot.length}
                          </Badge>
                        </AccordionTrigger>

                        <AccordionContent>
                          <nav
                            className="flex flex-col gap-1"
                            aria-label={`אותיות ${chapter.numberLabel}`}
                          >
                            {chapter.otiyot.map((item, otIdx) => {
                              const isActive =
                                !isReviewMode &&
                                chIdx === selectedChapterIndex &&
                                otIdx === selectedOtiyaIndex;
                              const isDone = completedIds.includes(item.id);
                              return (
                                <button
                                  key={item.id}
                                  type="button"
                                  className={cn(
                                    'w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-right text-xs transition-all cursor-pointer border',
                                    isActive
                                      ? 'bg-[var(--bg-highlight-strong)] border-[var(--border-gold)] text-[var(--foreground)] font-bold'
                                      : 'bg-transparent border-transparent text-[var(--text-secondary)] hover:bg-[var(--accent)] hover:text-[var(--foreground)]'
                                  )}
                                  onClick={() => handleSelectPosition(chIdx, otIdx)}
                                >
                                  <span
                                    className={cn(
                                      'shrink-0 w-7 h-7 rounded-md grid place-items-center font-bold text-sm',
                                      isActive
                                        ? 'bg-[var(--primary)] text-[var(--primary-foreground)]'
                                        : 'bg-[var(--secondary)] text-[var(--accent-gold)]'
                                    )}
                                    style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
                                  >
                                    {item.letter}
                                  </span>
                                  <span className="flex-1 min-w-0 leading-snug line-clamp-2">
                                    {item.shortTitle}
                                  </span>
                                  <span className="shrink-0">
                                    {isDone ? (
                                      <CheckCircle2 size={15} className="text-[var(--accent-green)]" />
                                    ) : (
                                      <Circle size={14} className="text-[var(--muted-foreground)] opacity-45" />
                                    )}
                                  </span>
                                </button>
                              );
                            })}
                          </nav>
                        </AccordionContent>
                      </AccordionItem>
                    );
                  })}
                </Accordion>
              )}

              {hasReviewLab && (
                <Button
                  type="button"
                  variant={isReviewMode ? 'default' : 'gold'}
                  className="w-full mt-3"
                  onClick={() => {
                    setIsReviewMode(true);
                    setIsSidebarOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  <Award size={16} />
                  <span>הסתכלות פנימית וחידון חזרה</span>
                </Button>
              )}
            </Card>
          </aside>

          {/* Main Document Canvas */}
          <main
            className={cn(
              'main-canvas',
              !isReviewMode && currentOtiya && 'has-mobile-bar'
            )}
          >
            {/* Breadcrumbs Bar */}
            <nav className="breadcrumbs-bar" aria-label="מיקום בספר">
              <button
                type="button"
                onClick={handleGoHome}
                className="crumb-item bg-transparent border-0 p-0 hover:text-[var(--accent-gold)] cursor-pointer"
              >
                מפת הספר
              </button>
              <ChevronLeft size={14} className="crumb-sep" />
              <span className="crumb-item">
                {activePart.hebrewNumber}: {activePart.title}
              </span>
              <ChevronLeft size={14} className="crumb-sep" />
              {isReviewMode && hasReviewLab ? (
                <span className="crumb-current">הסתכלות פנימית וחידון חזרה</span>
              ) : activeChapter && currentOtiya ? (
                <>
                  <span className="crumb-item">{activeChapter.numberLabel}</span>
                  <ChevronLeft size={14} className="crumb-sep" />
                  <span className="crumb-current">אות {currentOtiya.letter}׳</span>
                </>
              ) : (
                <span className="crumb-current">טוען...</span>
              )}
            </nav>

            {isReviewMode && hasReviewLab ? (
              <Part7ReviewLab partId={activePart.id} />
            ) : isLoadingPart || !activeChapter || !currentOtiya ? (
              <Card className="p-12 flex flex-col items-center justify-center gap-3 text-center">
                <Loader2 size={32} className="animate-spin text-[var(--accent-gold)]" />
                <p className="m-0 text-sm text-[var(--muted-foreground)]">
                  טוען את {activePart.hebrewNumber} — {activePart.title}...
                </p>
              </Card>
            ) : (
              <>
                <Card className="p-4 flex items-start gap-3">
                  <Badge variant="gold" className="shrink-0 mt-0.5">
                    {activePart.hebrewNumber} • {activeChapter.numberLabel}
                  </Badge>
                  <p className="m-0 text-sm text-[var(--text-secondary)]">
                    {activeChapter.intro}
                  </p>
                </Card>

                <OtiyaView
                  otiya={currentOtiya}
                  isCompleted={completedIds.includes(currentOtiya.id)}
                  onToggleComplete={() => handleToggleComplete(currentOtiya.id)}
                  onOpenTerm={handleOpenTerm}
                  onPrev={
                    prevItem
                      ? () => handleSelectPosition(prevItem.chIdx, prevItem.otIdx)
                      : null
                  }
                  onNext={
                    nextItem
                      ? () => handleSelectPosition(nextItem.chIdx, nextItem.otIdx)
                      : null
                  }
                  prevLabel={
                    prevItem && prevItem.chIdx !== selectedChapterIndex
                      ? `חזרה אל ${prevItem.chapter.numberLabel} • אות ${prevItem.otiya.letter}׳`
                      : 'לאות הקודמת'
                  }
                  nextLabel={
                    nextItem && nextItem.chIdx !== selectedChapterIndex
                      ? `המשך אל ${nextItem.chapter.numberLabel} • אות ${nextItem.otiya.letter}׳`
                      : 'לאות הבאה'
                  }
                  onOpenReview={
                    hasReviewLab
                      ? () => {
                          setIsReviewMode(true);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }
                      : null
                  }
                  onNextPart={
                    nextPart
                      ? () => handleSelectPart(selectedPartIndex + 1)
                      : null
                  }
                  nextPartLabel={
                    nextPart
                      ? `המשך אל ${nextPart.hebrewNumber}: ${nextPart.title}`
                      : undefined
                  }
                  chapterProgress={{
                    current: selectedOtiyaIndex + 1,
                    total: activeChapter.otiyot.length,
                    chapterLabel: activeChapter.numberLabel,
                  }}
                />
              </>
            )}
          </main>

          {/* Mobile Sticky Bottom Navigation Bar */}
          {!isReviewMode && currentOtiya && (
            <nav className="mobile-bottom-bar" aria-label="ניווט מהיר בנייד">
              <button
                type="button"
                className="mobile-bar-btn"
                disabled={!prevItem}
                onClick={() =>
                  prevItem && handleSelectPosition(prevItem.chIdx, prevItem.otIdx)
                }
              >
                <ChevronRight size={18} />
                <span>הקודמת</span>
              </button>

              <button
                type="button"
                className={cn(
                  'mobile-bar-btn',
                  completedIds.includes(currentOtiya.id) && 'done'
                )}
                onClick={() => handleToggleComplete(currentOtiya.id)}
              >
                <Check size={18} />
                <span>{completedIds.includes(currentOtiya.id) ? 'נלמד ✓' : 'סמן נלמד'}</span>
              </button>

              <button
                type="button"
                className={cn('mobile-bar-btn', isSidebarOpen && 'active')}
                onClick={() => setIsSidebarOpen((v) => !v)}
              >
                <ListTree size={18} />
                <span>תוכן</span>
              </button>

              <button
                type="button"
                className="mobile-bar-btn"
                disabled={!nextItem}
                onClick={() =>
                  nextItem && handleSelectPosition(nextItem.chIdx, nextItem.otIdx)
                }
              >
                <ChevronLeft size={18} />
                <span>הבאה</span>
              </button>
            </nav>
          )}
        </div>
      )}

      {/* Quick Search Modal */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectPart={(partId) => handleSelectPartById(partId, false)}
        onSelectTerm={(termId) => handleOpenTerm(termId)}
      />

      {/* Glossary Slide-over Modal */}
      <GlossaryModal
        selectedTermId={selectedTermId}
        isOpen={glossaryOpen}
        onClose={() => setGlossaryOpen(false)}
        onSelectTerm={(id) => setSelectedTermId(id || null)}
      />
    </div>
  );
}

export default App;
