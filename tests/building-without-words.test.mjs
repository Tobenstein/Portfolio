import test from 'node:test';
import assert from 'node:assert/strict';
import {
  gateway,
  pieces,
  isValid,
  nextPlacement,
} from '../app/case-studies/building-without-words/construction.ts';
await test('all guided prefixes are valid and conserve a ten-piece inventory', () => {
  assert.equal(pieces.length, 10);
  for (let i = 0; i <= 10; i++) {
    assert.ok(isValid(gateway.slice(0, i)));
    assert.equal(new Set(gateway.slice(0, i).map((p) => p.id)).size, i);
  }
});
await test('all seven crown variations remain supported', () => {
  for (let x = 0; x <= 6; x++)
    assert.ok(isValid([...gateway.slice(0, 9), { id: 9, x, y: 5 }]));
});
await test('rejects overlaps, missing supports, duplicates and out-of-bounds pieces', () => {
  for (const invalid of [
    [{ id: 0, x: 0, y: 1 }],
    [
      { id: 0, x: 0, y: 0 },
      { id: 1, x: 1, y: 0 },
    ],
    [
      { id: 0, x: 0, y: 0 },
      { id: 0, x: 2, y: 0 },
    ],
    [{ id: 0, x: 7, y: 0 }],
    [{ id: 0, x: 0, y: 6 }],
    gateway.filter((p) => p.id !== 0),
  ])
    assert.equal(isValid(invalid), false);
});
await test('bridge requires both ends supported; removing a support is rejected', () => {
  assert.equal(
    isValid([
      { id: 0, x: 0, y: 0 },
      { id: 8, x: 0, y: 1 },
    ]),
    false,
  );
  assert.ok(
    isValid([
      { id: 0, x: 0, y: 0 },
      { id: 1, x: 6, y: 0 },
      { id: 8, x: 0, y: 1 },
    ]),
  );
  assert.equal(isValid(gateway.filter((p) => p.id !== 8)), false);
});
await test('Create can independently reconstruct gateway through valid placements', () => {
  const state = [];
  for (const expected of gateway) {
    const p = nextPlacement(state, expected.id, expected.x);
    assert.deepEqual(p, expected);
    state.push(p);
  }
  assert.equal(nextPlacement(state, 0, 0), undefined);
});
await test('every offered placement preserves validity across alternate builds', () => {
  for (let seed = 0; seed < 20; seed++) {
    const state = [];
    for (const piece of pieces) {
      for (let j = 0; j < 8; j++) {
        const p = nextPlacement(state, piece.id, (j + seed) % 8);
        if (p) {
          state.push(p);
          assert.ok(isValid(state));
          break;
        }
      }
    }
  }
});

await test('direct placement moves the crown and protects supporting pieces', async () => {
  const { movePiece, returnPiece } =
    await import('../app/case-studies/building-without-words/construction.ts');
  const left = movePiece(gateway, { id: 9, x: 0, y: 5 });
  assert.ok(isValid(left));
  assert.equal(left.length, 10);
  assert.equal(movePiece(gateway, { id: 0, x: 2, y: 0 }), undefined);
  assert.equal(returnPiece(gateway, 0), undefined);
  assert.equal(returnPiece(gateway, 9).length, 9);
  assert.equal(movePiece([], { id: 0, x: 0, y: 1 }), undefined);
  assert.ok(isValid(movePiece([], { id: 0, x: 0, y: 0 })));
});
