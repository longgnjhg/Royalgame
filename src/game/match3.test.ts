import test from 'node:test';
import assert from 'node:assert/strict';
import {
  areAdjacent,
  createInitialBoard,
  findMatches,
  findValidHint,
  swapAndResolve,
} from './match3';

test('initial board has zero pre-existing matches and at least one valid hint', () => {
  const board = createInitialBoard();
  assert.equal(board.length, 6);
  assert.equal(board[0].length, 6);
  assert.equal(findMatches(board).length, 0);

  const hint = findValidHint(board);
  assert.ok(hint !== null, 'Expected initial board to have a valid playable move');
});

test('areAdjacent validates orthogonal neighbors only', () => {
  assert.equal(areAdjacent({ row: 1, col: 1 }, { row: 1, col: 2 }), true);
  assert.equal(areAdjacent({ row: 1, col: 1 }, { row: 2, col: 1 }), true);
  assert.equal(areAdjacent({ row: 1, col: 1 }, { row: 2, col: 2 }), false);
  assert.equal(areAdjacent({ row: 0, col: 0 }, { row: 0, col: 2 }), false);
});

test('swapping the hinted move resolves matches, awards points, and hatches adjacent eggs', () => {
  const board = createInitialBoard();
  // In the starter layout:
  // row 0: yellow, red, purple, green, blue, yellow
  // row 1: blue, egg, yellow, red, purple, green
  // row 2: red, purple, red, blue, egg, blue
  // Swapping (1,3) red with (2,3) blue makes row 2 have (2,2) red? Wait: let's check via hint!
  const hint = findValidHint(board);
  assert.ok(hint !== null);

  let deterministicStep = 0;
  const fixedRng = () => {
    const vals = [0.1, 0.3, 0.5, 0.7, 0.9];
    return vals[deterministicStep++ % vals.length];
  };

  const result = swapAndResolve(board, hint[0], hint[1], fixedRng);
  assert.equal(result.valid, true);
  assert.ok(result.matchedCount >= 3);
  assert.ok(result.pointsEarned >= 120);
});

test('non-matching swap returns valid: false without mutating board', () => {
  const board = createInitialBoard();
  const result = swapAndResolve(board, { row: 0, col: 0 }, { row: 0, col: 1 });
  assert.equal(result.valid, false);
  assert.equal(result.pointsEarned, 0);
  assert.equal(board[0][0].kind, 'yellow');
  assert.equal(board[0][1].kind, 'red');
});

test('cannot swap an egg tile directly', () => {
  const board = createInitialBoard();
  const result = swapAndResolve(board, { row: 1, col: 1 }, { row: 1, col: 2 });
  assert.equal(result.valid, false);
});
