import React, { useEffect, useState } from 'react';
import { X, BookOpen, Lightbulb, Search } from 'lucide-react';
import { GLOSSARY } from '../data/glossary';

interface GlossaryModalProps {
  selectedTermId: string | null;
  isOpen: boolean;
  onClose: () => void;
  onSelectTerm: (termId: string) => void;
}

export const GlossaryModal: React.FC<GlossaryModalProps> = ({
  selectedTermId,
  isOpen,
  onClose,
  onSelectTerm,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const allTerms = Object.values(GLOSSARY);
  const filteredTerms = allTerms.filter(
    (t) =>
      t.term.includes(query.trim()) ||
      t.shortDef.includes(query.trim()) ||
      t.category.includes(query.trim())
  );

  const activeTerm = selectedTermId ? GLOSSARY[selectedTermId] : null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="מילון מושגים">
      <div className="glossary-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="glossary-header">
          <div className="glossary-header-title">
            <BookOpen size={20} />
            <h2>מילון מושגים פשוט</h2>
          </div>
          <button type="button" className="btn-icon-only" onClick={onClose} aria-label="סגור מילון">
            <X size={20} />
          </button>
        </div>

        {activeTerm ? (
          <div className="glossary-detail">
            <button
              type="button"
              className="glossary-back-btn"
              onClick={() => onSelectTerm('')}
            >
              → חזרה לכל המושגים
            </button>

            <span className="term-category-badge">{activeTerm.category}</span>
            <h3 className="glossary-term-heading">{activeTerm.term}</h3>
            <p className="glossary-short-def">{activeTerm.shortDef}</p>

            <div className="glossary-section">
              <h4>הסבר פשוט</h4>
              <p>{activeTerm.simpleExplanation}</p>
            </div>

            <div className="glossary-analogy-box">
              <div className="analogy-label">
                <Lightbulb size={16} />
                <span>משל מהחיים</span>
              </div>
              <p>{activeTerm.analogy}</p>
            </div>
          </div>
        ) : (
          <div className="glossary-list-view">
            <div className="glossary-search">
              <Search size={16} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="חפש מושג (למשל: צמצום, קו, רשימו)..."
              />
            </div>

            <div className="glossary-items">
              {filteredTerms.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="glossary-item-card"
                  onClick={() => onSelectTerm(item.id)}
                >
                  <div className="glossary-item-top">
                    <strong>{item.term}</strong>
                    <span className="term-category-badge small">{item.category}</span>
                  </div>
                  <p>{item.shortDef}</p>
                </button>
              ))}
              {filteredTerms.length === 0 && (
                <p className="empty-state-text">לא נמצאו מושגים התואמים לחיפוש.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
