// components/BooksPanel.tsx

import { useRef } from 'react';
import type { ChangeEvent, KeyboardEvent } from 'react';

type BooksPanelProps = {
  booksText: string;
  booksCount: number;
  disabled?: boolean;
  onBooksTextChange: (value: string) => void;
  onGenerate: () => void;
  onCsvImport: (event: ChangeEvent<HTMLInputElement>) => void;
  onReset: () => void;
};

export function BooksPanel({
  booksText,
  booksCount,
  disabled = false,
  onBooksTextChange,
  onGenerate,
  onCsvImport,
  onReset,
}: BooksPanelProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleTextareaKeyDown = (
    event: KeyboardEvent<HTMLTextAreaElement>
  ) => {
    if (
      (event.ctrlKey || event.metaKey) &&
      event.key === 'Enter'
    ) {
      event.preventDefault();
      onGenerate();
    }
  };

  const handleCsvButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <aside
      className="page-wheel__panel"
      aria-labelledby="books-panel-title"
    >
      <h2 id="books-panel-title">Livres</h2>

      <label
        htmlFor="books-textarea"
        className="sr-only"
      >
        Liste des livres, un titre par ligne
      </label>

      <textarea
        id="books-textarea"
        rows={14}
        value={booksText}
        disabled={disabled}
        onChange={e => onBooksTextChange(e.target.value)}
        onKeyDown={handleTextareaKeyDown}
        placeholder={`Dune
Fondation
Le Hobbit
1984`}
        aria-describedby="books-help"
      />

      <p
        id="books-help"
        className="page-wheel__helper"
      >
        Saisissez un livre par ligne. Utilisez Ctrl + Entrée
        pour mettre la roue à jour.
      </p>

      <div
        className="page-wheel__actions"
        role="group"
        aria-label="Actions sur la liste des livres"
      >
        <button
          type="button"
          disabled={disabled}
          onClick={onGenerate}
        >
          Mettre à jour
        </button>

        <button
          type="button"
          disabled={disabled}
          onClick={handleCsvButtonClick}
        >
          Import CSV
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept=".csv,text/csv"
          onChange={onCsvImport}
          className="sr-only"
          tabIndex={-1}
        />

        <button
          type="button"
          disabled={disabled}
          onClick={onReset}
        >
          Réinitialiser
        </button>
      </div>

      <p
        className="page-wheel__count"
        aria-live="polite"
      >
        {booksCount} livre{booksCount > 1 ? 's' : ''}
      </p>
    </aside>
  );
}
