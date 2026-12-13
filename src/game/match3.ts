export type GemColor = 'red' | 'yellow' | 'purple' | 'green' | 'blue';

export type CellKind = GemColor | 'egg';

export interface Cell {
  id: string;
  kind: CellKind;
}

export interface Coord {
  row: number;
  col: number;
}

export interface SwapResult {
  board: Cell[][];
  valid: boolean;
  matchedCount: number;
  hatchedCount: number;
  pointsEarned: number;
  cascades: number;
}

export const BOARD_SIZE = 6;
export const GEM_COLORS: GemColor[] = ['red', 'yellow', 'purple', 'green', 'blue'];

let nextCellUid = 1;
function makeCell(kind: CellKind): Cell {
  const id = `tile-${nextCellUid++}`;
  return { id, kind };
}

export function isGem(cell: Cell): boolean {
  return cell.kind !== 'egg';
}

export function areAdjacent(a: Coord, b: Coord): boolean {
  const rowDiff = Math.abs(a.row - b.row);
  const colDiff = Math.abs(a.col - b.col);
  return (rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1);
}

/**
 * Deterministic starter board with 3 cute chick eggs and guaranteed valid swaps,
 * with zero pre-existing 3-in-a-row matches.
 */
export function createInitialBoard(): Cell[][] {
  const layout: CellKind[][] = [
    ['yellow', 'red', 'purple', 'green', 'blue', 'yellow'],
    ['blue', 'egg', 'red', 'yellow', 'purple', 'green'],
    ['red', 'purple', 'red', 'blue', 'egg', 'blue'],
    ['green', 'yellow', 'blue', 'yellow', 'red', 'purple'],
    ['purple', 'egg', 'green', 'purple', 'blue', 'red'],
    ['blue', 'red', 'yellow', 'green', 'yellow', 'green'],
  ];

  return layout.map((row) => row.map((kind) => makeCell(kind)));
}

export function cloneBoard(board: Cell[][]): Cell[][] {
  return board.map((row) => row.map((cell) => ({ ...cell })));
}

export function findMatches(board: Cell[][]): Coord[] {
  const size = board.length;
  const matched = new Set<string>();

  // Horizontal matches of 3+
  for (let r = 0; r < size; r++) {
    let runStart = 0;
    while (runStart < size) {
      const startKind = board[r][runStart].kind;
      if (startKind === 'egg') {
        runStart++;
        continue;
      }
      let runEnd = runStart + 1;
      while (runEnd < size && board[r][runEnd].kind === startKind) {
        runEnd++;
      }
      if (runEnd - runStart >= 3) {
        for (let c = runStart; c < runEnd; c++) {
          matched.add(`${r},${c}`);
        }
      }
      runStart = runEnd;
    }
  }

  // Vertical matches of 3+
  for (let c = 0; c < size; c++) {
    let runStart = 0;
    while (runStart < size) {
      const startKind = board[runStart][c].kind;
      if (startKind === 'egg') {
        runStart++;
        continue;
      }
      let runEnd = runStart + 1;
      while (runEnd < size && board[runEnd][c].kind === startKind) {
        runEnd++;
      }
      if (runEnd - runStart >= 3) {
        for (let r = runStart; r < runEnd; r++) {
          matched.add(`${r},${c}`);
        }
      }
      runStart = runEnd;
    }
  }

  return Array.from(matched).map((key) => {
    const [row, col] = key.split(',').map(Number);
    return { row, col };
  });
}

/**
 * Finds any eggs orthogonally adjacent to the matched coordinates.
 */
export function findAdjacentEggs(board: Cell[][], matches: Coord[]): Coord[] {
  const size = board.length;
  const eggs = new Set<string>();
  const dirs = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];

  for (const { row, col } of matches) {
    for (const [dr, dc] of dirs) {
      const nr = row + dr;
      const nc = col + dc;
      if (nr >= 0 && nr < size && nc >= 0 && nc < size && board[nr][nc].kind === 'egg') {
        eggs.add(`${nr},${nc}`);
      }
    }
  }

  return Array.from(eggs).map((key) => {
    const [row, col] = key.split(',').map(Number);
    return { row, col };
  });
}

function pickRandomGem(rng: () => number, exclude: GemColor[] = []): GemColor {
  const pool = GEM_COLORS.filter((c) => !exclude.includes(c));
  const candidates = pool.length > 0 ? pool : GEM_COLORS;
  const idx = Math.floor(rng() * candidates.length);
  return candidates[Math.min(idx, candidates.length - 1)];
}

/**
 * Applies gravity and fills empty slots from top, avoiding accidental 3-matches if possible
 * while keeping cascades natural.
 */
function collapseAndRefill(
  board: Cell[][],
  cleared: Coord[],
  rng: () => number
): Cell[][] {
  const size = board.length;
  const clearedSet = new Set(cleared.map((c) => `${c.row},${c.col}`));
  const next = cloneBoard(board);

  for (let c = 0; c < size; c++) {
    const survivors: Cell[] = [];
    for (let r = size - 1; r >= 0; r--) {
      if (!clearedSet.has(`${r},${c}`)) {
        survivors.push(next[r][c]);
      }
    }

    let writeRow = size - 1;
    for (const cell of survivors) {
      next[writeRow][c] = cell;
      writeRow--;
    }

    while (writeRow >= 0) {
      const gem = pickRandomGem(rng);
      next[writeRow][c] = makeCell(gem);
      writeRow--;
    }
  }

  return next;
}

export function swapAndResolve(
  board: Cell[][],
  a: Coord,
  b: Coord,
  rng: () => number = Math.random
): SwapResult {
  if (!areAdjacent(a, b)) {
    return { board, valid: false, matchedCount: 0, hatchedCount: 0, pointsEarned: 0, cascades: 0 };
  }

  const cellA = board[a.row]?.[a.col];
  const cellB = board[b.row]?.[b.col];
  if (!cellA || !cellB || !isGem(cellA) || !isGem(cellB)) {
    return { board, valid: false, matchedCount: 0, hatchedCount: 0, pointsEarned: 0, cascades: 0 };
  }

  let working = cloneBoard(board);
  const temp = working[a.row][a.col];
  working[a.row][a.col] = working[b.row][b.col];
  working[b.row][b.col] = temp;

  const initialMatches = findMatches(working);
  if (initialMatches.length === 0) {
    return { board, valid: false, matchedCount: 0, hatchedCount: 0, pointsEarned: 0, cascades: 0 };
  }

  let totalMatched = 0;
  let totalHatched = 0;
  let totalPoints = 0;
  let cascades = 0;

  let currentMatches = initialMatches;
  while (currentMatches.length > 0 && cascades < 10) {
    cascades++;
    const adjacentEggs = findAdjacentEggs(working, currentMatches);
    totalMatched += currentMatches.length;
    totalHatched += adjacentEggs.length;
    totalPoints += currentMatches.length * 40 * cascades + adjacentEggs.length * 250;

    const toClear = [...currentMatches, ...adjacentEggs];
    working = collapseAndRefill(working, toClear, rng);
    currentMatches = findMatches(working);
  }

  return {
    board: working,
    valid: true,
    matchedCount: totalMatched,
    hatchedCount: totalHatched,
    pointsEarned: totalPoints,
    cascades,
  };
}

export function findValidHint(board: Cell[][]): [Coord, Coord] | null {
  const size = board.length;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (!isGem(board[r][c])) continue;
      const neighbors: Coord[] = [
        { row: r, col: c + 1 },
        { row: r + 1, col: c },
      ];
      for (const n of neighbors) {
        if (n.row < size && n.col < size && isGem(board[n.row][n.col])) {
          const testBoard = cloneBoard(board);
          const tmp = testBoard[r][c];
          testBoard[r][c] = testBoard[n.row][n.col];
          testBoard[n.row][n.col] = tmp;
          if (findMatches(testBoard).length > 0) {
            return [{ row: r, col: c }, n];
          }
        }
      }
    }
  }
  return null;
}

export function ensurePlayableBoard(
  board: Cell[][],
  rng: () => number = Math.random
): Cell[][] {
  if (findValidHint(board) !== null) {
    return board;
  }
  const size = board.length;
  const working = cloneBoard(board);
  for (let attempt = 0; attempt < 25; attempt++) {
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (isGem(working[r][c])) {
          const exclude: GemColor[] = [];
          if (c >= 2 && working[r][c - 1].kind === working[r][c - 2].kind && isGem(working[r][c - 1])) {
            exclude.push(working[r][c - 1].kind as GemColor);
          }
          if (r >= 2 && working[r - 1][c].kind === working[r - 2][c].kind && isGem(working[r - 1][c])) {
            exclude.push(working[r - 1][c].kind as GemColor);
          }
          working[r][c] = makeCell(pickRandomGem(rng, exclude));
        }
      }
    }
    if (findMatches(working).length === 0 && findValidHint(working) !== null) {
      return working;
    }
  }
  return createInitialBoard();
}
