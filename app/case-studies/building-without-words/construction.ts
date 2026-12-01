export type Placement = { id: number; x: number; y: number };
export const pieces = Array.from({ length: 10 }, (_, id) => ({
  id,
  width: id === 8 ? 8 : 2,
  colour: [
    '#b94b3b',
    '#38768a',
    '#d0a43a',
    '#568466',
    '#b94b3b',
    '#38768a',
    '#d0a43a',
    '#568466',
    '#38768a',
    '#b94b3b',
  ][id],
  name:
    id === 8
      ? 'Bridge · 8 × 2'
      : `${id === 9 ? 'Crown' : 'Brick'} ${id + 1} · 2 × 2`,
}));
export const gateway: Placement[] = [
  { id: 0, x: 0, y: 0 },
  { id: 1, x: 6, y: 0 },
  { id: 2, x: 0, y: 1 },
  { id: 3, x: 6, y: 1 },
  { id: 4, x: 0, y: 2 },
  { id: 5, x: 6, y: 2 },
  { id: 6, x: 0, y: 3 },
  { id: 7, x: 6, y: 3 },
  { id: 8, x: 0, y: 4 },
  { id: 9, x: 3, y: 5 },
];
// Front elevation: one two-stud-deep plane. Small bricks need full support;
// the rigid bridge needs two studs of support at each end. No cantilevers.
export function isValid(state: Placement[]): boolean {
  if (new Set(state.map((p) => p.id)).size !== state.length) return false;
  return state.every((p) => {
    const piece = pieces[p.id];
    if (
      !piece ||
      !Number.isInteger(p.x) ||
      !Number.isInteger(p.y) ||
      p.x < 0 ||
      p.y < 0 ||
      p.y > 5 ||
      p.x + piece.width > 8
    )
      return false;
    if (
      state.some(
        (q) =>
          q.id !== p.id &&
          q.y === p.y &&
          q.x < p.x + piece.width &&
          q.x + pieces[q.id].width > p.x,
      )
    )
      return false;
    if (p.y === 0) return true;
    const supported = (x: number) =>
      state.some(
        (q) => q.y === p.y - 1 && q.x <= x && q.x + pieces[q.id].width > x,
      );
    const offsets = piece.width === 8 ? [0, 1, 6, 7] : [0, 1];
    return offsets.every((x) => supported(p.x + x));
  });
}
export function nextPlacement(
  state: Placement[],
  id: number,
  x: number,
): Placement | undefined {
  if (state.some((p) => p.id === id)) return;
  for (let y = 5; y >= 0; y--) {
    const candidate = { id, x, y };
    if (isValid([...state, candidate])) return candidate;
  }
}

export function movePiece(
  state: Placement[],
  placement: Placement,
): Placement[] | undefined {
  const rest = state.filter((p) => p.id !== placement.id);
  if (!isValid(rest)) return;
  const result = [...rest, placement];
  return isValid(result) ? result : undefined;
}

export function returnPiece(
  state: Placement[],
  id: number,
): Placement[] | undefined {
  const result = state.filter((p) => p.id !== id);
  return result.length !== state.length && isValid(result) ? result : undefined;
}
