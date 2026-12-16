// src/features/anti-pal-wheel/PageWheel.tsx

import { useEffect, useMemo, useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import Papa from 'papaparse';

import { Wheel } from './components/Wheel';
import { BooksPanel } from './components/BooksPanel';
import { ZoneSoutien } from './components/ZoneSoutien'
import './styles/PageWheel.css';

const STORAGE_KEY = 'anti-pal-wheel-books';
const SPIN_DURATION_MS = 5000;

function loadInitialBooks(): string[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return [];
    }

    const parsed: unknown = JSON.parse(stored);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return [
      ...new Set(
        parsed
          .map(item => (typeof item === 'string' ? item.trim() : ''))
          .filter(Boolean)
      ),
    ];
  } catch {
    return [];
  }
}

function normalizeBookList(items: string[]): string[] {
  const cleaned = items
    .map(book => book.trim())
    .filter(Boolean);

  return [...new Set(cleaned)];
}

export default function PageWheel() {
  const [books, setBooks] = useState<string[]>(loadInitialBooks);
  const [booksText, setBooksText] = useState<string>(() =>
    loadInitialBooks().join('\n')
  );
  const [winner, setWinner] = useState<string | null>(null);
  const [rotation, setRotation] = useState<number>(0);
  const [spinning, setSpinning] = useState<boolean>(false);

  const winnerRef = useRef<string | null>(null);
  const spinTimeoutRef = useRef<number | null>(null);

  const clearSpinTimer = () => {
    if (spinTimeoutRef.current !== null) {
      window.clearTimeout(spinTimeoutRef.current);
      spinTimeoutRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      clearSpinTimer();
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
    } catch {
      // Ignore les erreurs de quota ou de stockage indisponible
    }
  }, [books]);

  const wheelBooks = useMemo(
    () => books.filter(Boolean),
    [books]
  );

  const handleGenerate = () => {
    if (spinning) {
      return;
    }

    const uniqueValues = normalizeBookList(booksText.split('\n'));
    setBooks(uniqueValues);
    setBooksText(uniqueValues.join('\n'));
    setWinner(null);
  };

  const handleCsvImport = (event: ChangeEvent<HTMLInputElement>) => {
    if (spinning) {
      return;
    }

    const file = event.target.files?.[0];
    event.target.value = '';

    if (!file) {
      return;
    }

    Papa.parse<unknown>(file, {
      skipEmptyLines: true,
      complete(result: Papa.ParseResult<unknown>) {
        const values = result.data.flatMap((row: unknown) =>
          Array.isArray(row) ? row : [row]
        );
        const uniqueValues = normalizeBookList(
          values.map((v: unknown) => (v == null ? '' : String(v)))
        );

        setBooks(uniqueValues);
        setBooksText(uniqueValues.join('\n'));
        setWinner(null);
      },
    });
  };

  const handleSpin = () => {
    if (spinning || wheelBooks.length < 2) {
      return;
    }

    clearSpinTimer();

    const winnerIndex = Math.floor(Math.random() * wheelBooks.length);
    const selectedBook = wheelBooks[winnerIndex];
    winnerRef.current = selectedBook;

    const segmentAngle = 360 / wheelBooks.length;
    const centerAngle = winnerIndex * segmentAngle + segmentAngle / 2;

    // Aligne le centre du segment gagnant sous le pointeur du haut (0°)
    const targetMod = (360 - (centerAngle % 360)) % 360;
    const currentMod = ((rotation % 360) + 360) % 360;
    const deltaToTarget = (targetMod - currentMod + 360) % 360;
    const randomTurns = 7 + Math.floor(Math.random() * 4);

    const finalRotation = rotation + randomTurns * 360 + deltaToTarget;

    setWinner(null);
    setSpinning(true);
    setRotation(finalRotation);

    spinTimeoutRef.current = window.setTimeout(() => {
      setWinner(winnerRef.current);
      setSpinning(false);
      spinTimeoutRef.current = null;
    }, SPIN_DURATION_MS);
  };

  const handleRemoveWinner = () => {
    if (!winner || spinning) {
      return;
    }

    const confirmed = window.confirm(
      `"${winner}" sera retiré de la roue.`
    );

    if (!confirmed) {
      return;
    }

    const nextBooks = books.filter(book => book !== winner);
    setBooks(nextBooks);
    setBooksText(nextBooks.join('\n'));
    setWinner(null);
  };

  const handleReset = () => {
    if (spinning) {
      return;
    }

    const confirmed = window.confirm(
      'Réinitialiser complètement la roue ?'
    );

    if (!confirmed) {
      return;
    }

    clearSpinTimer();

    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore les erreurs de stockage
    }

    setBooks([]);
    setBooksText('');
    setWinner(null);
    setRotation(0);
    setSpinning(false);
  };

  return (
    <div className="page-wheel">
      <header className="page-wheel__entete">
        <h1 className="page-wheel__titre">Roue Anti-PAL</h1>

        <p className="page-wheel__sous-titre">
          Le hasard choisit votre prochaine lecture à votre place.
        </p>
      </header>

      <div className="page-wheel__contenu">
        <BooksPanel
          booksText={booksText}
          booksCount={wheelBooks.length}
          disabled={spinning}
          onBooksTextChange={setBooksText}
          onGenerate={handleGenerate}
          onCsvImport={handleCsvImport}
          onReset={handleReset}
        />

        <section className="page-wheel__wheel-section">
          <div className="page-wheel__pointer" aria-hidden="true" />

          {wheelBooks.length > 0 ? (
            <Wheel
              books={wheelBooks}
              rotation={rotation}
            />
          ) : (
            <div className="page-wheel__empty">
              Ajoutez au moins deux livres pour lancer la roue.
            </div>
          )}

          <button
            type="button"
            className="page-wheel__spin"
            onClick={handleSpin}
            disabled={spinning || wheelBooks.length < 2}
          >
            {spinning ? 'Rotation...' : 'Tourner'}
          </button>

          {winner && (
            <div className="page-wheel__winner">
              <p>📚 Votre prochaine lecture :</p>

              <strong>{winner}</strong>

              <button
                type="button"
                onClick={handleRemoveWinner}
              >
                Retirer de la roue
              </button>
			  <ZoneSoutien />
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
