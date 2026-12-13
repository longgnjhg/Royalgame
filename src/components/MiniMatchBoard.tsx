import React, { useState } from 'react';
import { Lightbulb, RotateCcw } from 'lucide-react';
import {
  areAdjacent,
  Cell,
  CellKind,
  Coord,
  createInitialBoard,
  ensurePlayableBoard,
  findValidHint,
  isGem,
  swapAndResolve,
} from '../game/match3';

const KIND_NAMES: Record<CellKind, string> = {
  red: 'Red Jelly',
  yellow: 'Sunny Drop',
  purple: 'Purple Star',
  green: 'Green Melon',
  blue: 'Blue Orb',
  egg: 'Chick Egg',
};

const TileGraphic: React.FC<{ kind: CellKind }> = ({ kind }) => {
  switch (kind) {
    case 'red':
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8 sm:w-9 sm:h-9 drop-shadow-sm" aria-hidden="true">
          <ellipse cx="24" cy="25" rx="17" ry="13" fill="#E11D48" />
          <ellipse cx="24" cy="23" rx="16" ry="12" fill="#FF3B6B" />
          <ellipse cx="19" cy="18" rx="6" ry="3" fill="#FDA4AF" opacity="0.85" />
        </svg>
      );
    case 'yellow':
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8 sm:w-9 sm:h-9 drop-shadow-sm" aria-hidden="true">
          <path
            d="M24 6C24 6 38 20 38 30C38 37.7 31.7 43 24 43C16.3 43 10 37.7 10 30C10 20 24 6 24 6Z"
            fill="#EAB308"
          />
          <path
            d="M24 8C24 8 36 20 36 29C36 35.6 30.6 40 24 40C17.4 40 12 35.6 12 29C12 20 24 8 24 8Z"
            fill="#FACC15"
          />
          <ellipse cx="19" cy="24" rx="3" ry="5" fill="#FEF9C3" opacity="0.85" />
        </svg>
      );
    case 'purple':
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8 sm:w-9 sm:h-9 drop-shadow-sm" aria-hidden="true">
          <path
            d="M24 5L29.5 13.5L39.5 15L34.5 24L39.5 33L29.5 34.5L24 43L18.5 34.5L8.5 33L13.5 24L8.5 15L18.5 13.5Z"
            fill="#9333EA"
          />
          <path
            d="M24 8L28.8 15.2L37.2 16.5L32.8 24L37.2 31.5L28.8 32.8L24 40L19.2 32.8L10.8 31.5L15.2 24L10.8 16.5L19.2 15.2Z"
            fill="#C084FC"
          />
          <circle cx="24" cy="24" r="3" fill="#F3E8FF" />
          <circle cx="18" cy="20" r="1.5" fill="#F3E8FF" />
          <circle cx="30" cy="20" r="1.5" fill="#F3E8FF" />
        </svg>
      );
    case 'green':
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8 sm:w-9 sm:h-9 drop-shadow-sm" aria-hidden="true">
          <rect x="8" y="9" width="32" height="32" rx="9" fill="#16A34A" />
          <rect x="9" y="8" width="30" height="30" rx="8" fill="#22C55E" />
          <rect x="13" y="12" width="12" height="5" rx="2.5" fill="#BBF7D0" opacity="0.85" />
        </svg>
      );
    case 'blue':
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8 sm:w-9 sm:h-9 drop-shadow-sm" aria-hidden="true">
          <circle cx="24" cy="25" r="16" fill="#1D4ED8" />
          <circle cx="24" cy="23" r="15.5" fill="#3B82F6" />
          <path d="M9 23.5H39" stroke="#1E40AF" strokeWidth="2.5" opacity="0.6" />
          <ellipse cx="19" cy="15" rx="5.5" ry="3" fill="#DBEAFE" opacity="0.9" />
        </svg>
      );
    case 'egg':
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9 sm:w-10 sm:h-10 drop-shadow-sm" aria-hidden="true">
          {/* Pink Chick peeking out */}
          <circle cx="24" cy="18" r="11" fill="#F43F85" />
          <circle cx="20" cy="16.5" r="2.2" fill="#FFFFFF" />
          <circle cx="28" cy="16.5" r="2.2" fill="#FFFFFF" />
          <circle cx="20.4" cy="16.5" r="1.1" fill="#1A1625" />
          <circle cx="28.4" cy="16.5" r="1.1" fill="#1A1625" />
          <polygon points="22,20 26,20 24,23.5" fill="#FACC15" />
          {/* White Cracked Egg Shell */}
          <path
            d="M11 26L17 30L24 25L31 30L37 26C37 35 31.5 42 24 42C16.5 42 11 35 11 26Z"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="1.5"
          />
        </svg>
      );
  }
};

export const MiniMatchBoard: React.FC = () => {
  const [board, setBoard] = useState<Cell[][]>(() => createInitialBoard());
  const [selected, setSelected] = useState<Coord | null>(null);
  const [hintPair, setHintPair] = useState<[Coord, Coord] | null>(null);
  const [score, setScore] = useState(0);
  const [movesLeft, setMovesLeft] = useState(15);
  const [chicksHatched, setChicksHatched] = useState(0);
  const [feedback, setFeedback] = useState('Swap two neighbors to match 3 and hatch the eggs.');

  const totalEggsTarget = 3;
  const isWon = chicksHatched >= totalEggsTarget;
  const isOutOfMoves = movesLeft <= 0 && !isWon;

  const handleReset = () => {
    setBoard(createInitialBoard());
    setSelected(null);
    setHintPair(null);
    setScore(0);
    setMovesLeft(15);
    setChicksHatched(0);
    setFeedback('Board reset! Match 3 candies next to an egg to hatch a chick.');
  };

  const handleHint = () => {
    if (isWon || isOutOfMoves) return;
    const hint = findValidHint(board);
    if (hint) {
      setHintPair(hint);
      setSelected(null);
      setFeedback('Hint highlighted! Swap the two glowing tiles.');
    } else {
      const reshuffled = ensurePlayableBoard(board);
      setBoard(reshuffled);
      setFeedback('Fresh tiles shuffled in for you!');
    }
  };

  const handleTileClick = (row: number, col: number) => {
    if (isWon || isOutOfMoves) return;

    const clickedCell = board[row][col];
    if (!isGem(clickedCell)) {
      setFeedback('Match 3 candies right next to a chick egg to hatch it!');
      return;
    }

    setHintPair(null);

    if (!selected) {
      setSelected({ row, col });
      return;
    }

    if (selected.row === row && selected.col === col) {
      setSelected(null);
      return;
    }

    if (!areAdjacent(selected, { row, col })) {
      setSelected({ row, col });
      return;
    }

    const result = swapAndResolve(board, selected, { row, col });
    setSelected(null);

    if (!result.valid) {
      setFeedback('That swap does not make 3 in a row—try another pair!');
      return;
    }

    const nextBoard = ensurePlayableBoard(result.board);
    setBoard(nextBoard);
    setScore((prev) => prev + result.pointsEarned);
    setMovesLeft((prev) => Math.max(0, prev - 1));

    const nextChicks = Math.min(totalEggsTarget, chicksHatched + result.hatchedCount);
    setChicksHatched(nextChicks);

    if (nextChicks >= totalEggsTarget) {
      setFeedback('Hooray! You hatched all 3 chicks! Tap Reset to play again.');
    } else if (result.hatchedCount > 0) {
      setFeedback(`Yay! +${result.pointsEarned} pts and ${result.hatchedCount} chick hatched!`);
    } else if (result.cascades > 1) {
      setFeedback(`Awesome ${result.cascades}x cascade! +${result.pointsEarned} pts!`);
    } else {
      setFeedback(`Nice match! +${result.pointsEarned} pts!`);
    }
  };

  const isHighlightedHint = (r: number, c: number) =>
    hintPair !== null &&
    ((hintPair[0].row === r && hintPair[0].col === c) ||
      (hintPair[1].row === r && hintPair[1].col === c));

  return (
    <div
      className="rounded-3xl bg-[#1B1628] border border-[#2E2744] p-5 sm:p-6"
      data-testid="mini-match-board"
    >
      {/* Top Game HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#2E2744]">
        <div className="flex items-center gap-5">
          <div>
            <span className="block text-xs font-medium text-[#A89EC2]">Score</span>
            <span
              className="font-display text-xl font-bold text-[#F5F3FA] tabular-nums"
              data-testid="match-score"
            >
              {score}
            </span>
          </div>
          <div>
            <span className="block text-xs font-medium text-[#A89EC2]">Moves</span>
            <span
              className="font-display text-xl font-bold text-[#F5F3FA] tabular-nums"
              data-testid="match-moves"
            >
              {movesLeft}
            </span>
          </div>
          <div>
            <span className="block text-xs font-medium text-[#A89EC2]">Chicks</span>
            <span
              className="font-display text-xl font-bold text-[#FF5278] tabular-nums"
              data-testid="match-chicks"
            >
              {chicksHatched}/{totalEggsTarget}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleHint}
            disabled={isWon || isOutOfMoves}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl bg-[#3A2E14] text-[#FDE68A] border border-[#5C481C] hover:bg-[#4A3B1A] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
            Hint
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl bg-[#231D34] text-[#F5F3FA] border border-[#3B3257] hover:bg-[#2D2643] transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>

      {/* Interactive 6x6 Grid */}
      <div
        role="grid"
        aria-label="Playable 6 by 6 Match 3 puzzle board"
        className="mt-4 grid grid-cols-6 gap-1.5 sm:gap-2 p-2.5 sm:p-3 rounded-2xl bg-[#251E38] border-2 border-[#4A3E6B]"
      >
        {board.map((row, rIdx) =>
          row.map((cell, cIdx) => {
            const isSelected = selected?.row === rIdx && selected?.col === cIdx;
            const isHinted = isHighlightedHint(rIdx, cIdx);
            return (
              <button
                key={cell.id}
                type="button"
                onClick={() => handleTileClick(rIdx, cIdx)}
                aria-label={`Row ${rIdx + 1} Column ${cIdx + 1} ${KIND_NAMES[cell.kind]}`}
                aria-pressed={isSelected}
                className={`aspect-square min-h-[44px] flex items-center justify-center rounded-xl transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] ${
                  isSelected
                    ? 'bg-[#51437A] ring-2 ring-[#FACC15] scale-105'
                    : isHinted
                      ? 'bg-[#51437A] ring-2 ring-[#34D399] scale-105'
                      : 'bg-[#342B4F] hover:bg-[#403561] active:scale-95'
                }`}
              >
                <TileGraphic kind={cell.kind} />
              </button>
            );
          })
        )}
      </div>

      {/* Kid-Friendly Feedback Status Line */}
      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-[#D8D0EA]" role="status" data-testid="match-feedback">
          {feedback}
        </p>
        {(isWon || isOutOfMoves) && (
          <button
            type="button"
            onClick={handleReset}
            className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#FF3864] hover:bg-[#FF5278] rounded-lg whitespace-nowrap cursor-pointer"
          >
            Play Again
          </button>
        )}
      </div>
    </div>
  );
};
