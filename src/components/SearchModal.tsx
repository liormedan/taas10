import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Search, X, Layers, BookOpen, ArrowLeft } from 'lucide-react';
import { PARTS_META, FOUR_GATES } from '../data/catalog';
import { GLOSSARY } from '../data/glossary';
import { Badge } from './ui/badge';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPart: (partId: string) => void;
  onSelectTerm: (termId: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectPart,
  onSelectTerm,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const normalized = query.trim().toLowerCase();

  const matchingParts = useMemo(() => {
    if (!normalized) return PARTS_META.slice(0, 6);
    return PARTS_META.filter((p) => {
      const gate = FOUR_GATES.find((g) => g.partNumbers.includes(p.partNumber));
      const haystack = `${p.hebrewNumber} ${p.title} ${p.subtitle} ${gate?.title ?? ''}`.toLowerCase();
      return haystack.includes(normalized);
    });
  }, [normalized]);

  const matchingTerms = useMemo(() => {
    const allTerms = Object.values(GLOSSARY);
    if (!normalized) return allTerms.slice(0, 6);
    return allTerms
      .filter((t) => {
        const haystack = `${t.term} ${t.shortDef} ${t.simpleExplanation} ${t.category}`.toLowerCase();
        return haystack.includes(normalized);
      })
      .slice(0, 12);
  }, [normalized]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="חיפוש מהיר באתר"
    >
      <div
        className="w-full max-w-2xl mx-4 my-auto rounded-2xl border border-[var(--border-gold)] bg-[var(--card)] text-[var(--card-foreground)] shadow-2xl overflow-hidden flex flex-col max-h-[82vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border)] bg-[var(--secondary)]/50">
          <Search size={18} className="text-[var(--accent-gold)] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="חפש חלק, נושא או מושג (למשל: צמצום, פרסא, אריך אנפין, מ״ן, אצילות)..."
            className="flex-1 bg-transparent border-0 outline-none text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs text-[var(--muted-foreground)] hover:text-[var(--foreground)] bg-transparent border-0 px-1.5 py-0.5 cursor-pointer"
            >
              נקה
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="סגור חיפוש"
            className="w-8 h-8 rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] grid place-items-center hover:bg-[var(--accent)] cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Results */}
        <div className="overflow-y-auto p-4 flex flex-col gap-5">
          {/* Parts Results */}
          <section className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs font-bold text-[var(--muted-foreground)] px-1">
              <span className="flex items-center gap-1.5">
                <Layers size={14} className="text-[var(--accent-gold)]" />
                <span>{normalized ? `חלקי הספר (${matchingParts.length})` : 'חלקים מומלצים'}</span>
              </span>
            </div>

            {matchingParts.length === 0 ? (
              <p className="m-0 text-xs text-[var(--muted-foreground)] px-2 py-2">
                לא נמצאו חלקים תואמים לחיפוש.
              </p>
            ) : (
              <div className="flex flex-col gap-1.5">
                {matchingParts.map((part) => (
                  <button
                    key={part.id}
                    type="button"
                    onClick={() => {
                      onSelectPart(part.id);
                      onClose();
                    }}
                    className="w-full text-right p-2.5 rounded-xl border border-[var(--border)] hover:border-[var(--border-gold)] bg-[var(--secondary)]/30 hover:bg-[var(--bg-highlight)] transition-all cursor-pointer flex items-center gap-3"
                  >
                    <Badge variant="gold" className="shrink-0">
                      {part.hebrewNumber}
                    </Badge>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold text-[var(--foreground)] truncate">
                        {part.title}
                      </div>
                      <div className="text-xs text-[var(--muted-foreground)] truncate">
                        {part.subtitle}
                      </div>
                    </div>
                    <ArrowLeft size={14} className="text-[var(--accent-gold)] shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </section>

          {/* Glossary Results */}
          <section className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs font-bold text-[var(--muted-foreground)] px-1">
              <span className="flex items-center gap-1.5">
                <BookOpen size={14} className="text-[var(--accent-gold)]" />
                <span>{normalized ? `מושגים במילון (${matchingTerms.length})` : 'מושגי יסוד במילון'}</span>
              </span>
            </div>

            {matchingTerms.length === 0 ? (
              <p className="m-0 text-xs text-[var(--muted-foreground)] px-2 py-2">
                לא נמצאו מושגים תואמים לחיפוש.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {matchingTerms.map((term) => (
                  <button
                    key={term.id}
                    type="button"
                    onClick={() => {
                      onSelectTerm(term.id);
                      onClose();
                    }}
                    className="text-right p-2.5 rounded-xl border border-[var(--border)] hover:border-[var(--border-gold)] bg-[var(--secondary)]/25 hover:bg-[var(--bg-highlight)] transition-all cursor-pointer flex flex-col gap-1"
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="text-xs font-bold text-[var(--foreground)]">
                        {term.term}
                      </span>
                      <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                        {term.category}
                      </Badge>
                    </div>
                    <p className="m-0 text-[11px] text-[var(--muted-foreground)] line-clamp-2 leading-snug">
                      {term.shortDef}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
