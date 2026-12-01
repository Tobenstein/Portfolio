'use client';
/* eslint-disable jsx-a11y/no-noninteractive-element-interactions, jsx-a11y/no-noninteractive-tabindex -- The custom application canvas implements arrow-key positioning, Enter placement and Escape cancellation. */

import './direct-prototype.css';
import { CornerUpLeft, Trash2 } from 'lucide-react';
import { useRef, useState, type PointerEvent, type KeyboardEvent } from 'react';
import { gateway, pieces, type Placement } from './construction';

type Mode = 'Build' | 'Adapt' | 'Create';
type Drag = { id: number; startX: number; startY: number; moved: boolean };
const initial = {
  Build: [[]] as Placement[][],
  Adapt: [[]] as Placement[][],
  Create: [[]] as Placement[][],
};

export default function DirectPrototype() {
  const [mode, setMode] = useState<Mode>('Build');
  const [histories, setHistories] = useState(initial);
  const [selected, setSelected] = useState<number | null>(null);
  const [hover, setHover] = useState<Placement | null>(null);
  const [dragging, setDragging] = useState(false);
  const [cursor, setCursor] = useState<{
    id: number;
    x: number;
    y: number;
    width: number;
    height: number;
  } | null>(null);
  const [notice, setNotice] = useState(
    'Drag the highlighted brick onto its outline. Or select it, then select the outline.',
  );
  const board = useRef<HTMLDivElement>(null);
  const bin = useRef<HTMLButtonElement>(null);
  const drag = useRef<Drag | null>(null);
  const suppressClick = useRef(false);
  const history = histories[mode];
  const state = history[history.length - 1];
  const remaining = pieces.filter((p) => !state.some((q) => q.id === p.id));
  const target = hover;

  function commit(value: Placement[], message: string) {
    setHistories((h) => ({ ...h, [mode]: [...h[mode], value] }));
    setSelected(null);
    setHover(null);
    setNotice(message);
  }
  function permitted(p: Placement) {
    if (mode === 'Create') return true;
    return gateway.some(
      (slot) =>
        slot.x === p.x &&
        slot.y === p.y &&
        (mode === 'Build'
          ? slot.id === p.id
          : pieces[slot.id].width === pieces[p.id].width),
    );
  }
  function candidate(p: Placement) {
    if (!permitted(p)) return undefined;
    const rest = state.filter((q) => q.id !== p.id);
    if (
      rest.some(
        (q) =>
          q.y === p.y &&
          q.x < p.x + pieces[p.id].width &&
          p.x < q.x + pieces[q.id].width,
      )
    )
      return undefined;
    if (mode === 'Create' && p.y > 0) {
      const offsets = pieces[p.id].width === 8 ? [0, 1, 6, 7] : [0, 1];
      if (
        !offsets.every((offset) =>
          rest.some(
            (q) =>
              q.y === p.y - 1 &&
              q.x <= p.x + offset &&
              q.x + pieces[q.id].width > p.x + offset,
          ),
        )
      )
        return undefined;
    }
    return [...rest, p];
  }
  function place(p: Placement) {
    if (mode === 'Create') {
      const connected = candidate(p);
      commit(
        [...state.filter((q) => q.id !== p.id), p],
        connected
          ? 'Brick placed in a supported position.'
          : 'Brick placed. This position overlaps another brick or has no support.',
      );
      setHover(p);
      return;
    }
    if (!permitted(p)) {
      setNotice(
        'Try the outlined position for this step. You can explore other arrangements in Create.',
      );
      return;
    }
    const result = candidate(p);
    if (!result) {
      setNotice(
        'This brick needs a clear space and support underneath. Try a lower position or move the bricks above it first.',
      );
      return;
    }
    commit(
      result,
      mode === 'Build' && result.length === 10
        ? 'Your gateway is complete. Try Adapt to change it, or Create to build your own.'
        : 'Brick connected. What would you like to try next?',
    );
  }
  function takeBack(id: number) {
    commit(
      state.filter((p) => p.id !== id),
      'Brick returned to the inventory.',
    );
  }
  function choose(id: number) {
    setSelected(id);
    setHover(
      mode === 'Build'
        ? gateway.find((p) => p.id === id)!
        : state.find((p) => p.id === id) || { id, x: 0, y: 0 },
    );
    setNotice(
      'Now select a position in the building area. With a keyboard, Tab to the building area, use the arrow keys, then Enter.',
    );
  }
  function pointerDown(e: PointerEvent<HTMLButtonElement>, id: number) {
    if (e.button !== 0) return;
    suppressClick.current = false;
    choose(id);
    drag.current = { id, startX: e.clientX, startY: e.clientY, moved: false };
    e.preventDefault();
    const bounds = board.current?.getBoundingClientRect();
    setCursor({
      id,
      x: e.clientX,
      y: e.clientY,
      width: ((bounds?.width || 320) * pieces[id].width) / 8,
      height: (bounds?.height || 240) / 6,
    });
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function position(x: number, y: number, id: number): Placement | null {
    const rect = board.current?.getBoundingClientRect();
    if (
      !rect ||
      x < rect.left ||
      x > rect.right ||
      y < rect.top ||
      y > rect.bottom
    )
      return null;
    if (mode !== 'Create') {
      const column = ((x - rect.left) / rect.width) * 8;
      const layer = ((rect.bottom - y) / rect.height) * 6;
      const slot = gateway.find(
        (p) =>
          column >= p.x &&
          column < p.x + pieces[p.id].width &&
          layer >= p.y &&
          layer < p.y + 1,
      );
      return slot ? { ...slot, id } : null;
    }
    return {
      id,
      x: Math.max(
        0,
        Math.min(
          8 - pieces[id].width,
          Math.round(((x - rect.left) / rect.width) * 8 - pieces[id].width / 2),
        ),
      ),
      y: Math.max(
        0,
        Math.min(5, Math.floor(((rect.bottom - y) / rect.height) * 6)),
      ),
    };
  }
  function pointerMove(e: PointerEvent<HTMLDivElement>) {
    const active = drag.current;
    if (!active) return;
    if (Math.hypot(e.clientX - active.startX, e.clientY - active.startY) > 5)
      active.moved = true;
    if (active.moved) {
      setDragging(true);
      setCursor((c) => (c ? { ...c, x: e.clientX, y: e.clientY } : null));
      setHover(position(e.clientX, e.clientY, active.id));
    }
  }
  function pointerUp(e: PointerEvent<HTMLDivElement>) {
    const active = drag.current;
    drag.current = null;
    setDragging(false);
    setCursor(null);
    if (!active?.moved) return;
    suppressClick.current = true;
    const p = position(e.clientX, e.clientY, active.id);
    const r = bin.current?.getBoundingClientRect();
    if (p) place(p);
    else if (
      r &&
      e.clientX >= r.left &&
      e.clientX <= r.right &&
      e.clientY >= r.top &&
      e.clientY <= r.bottom
    )
      takeBack(active.id);
    else {
      setHover(null);
      setNotice(
        'Nothing changed. Drop the brick inside the building area or return it to the inventory.',
      );
    }
  }
  function keyboard(e: KeyboardEvent<HTMLDivElement>) {
    if (e.target !== e.currentTarget || selected === null) return;
    const p = hover || { id: selected, x: 0, y: 0 };
    if (
      [
        'ArrowLeft',
        'ArrowRight',
        'ArrowUp',
        'ArrowDown',
        'Enter',
        ' ',
        'Escape',
      ].includes(e.key)
    )
      e.preventDefault();
    if (e.key === 'Escape') {
      setSelected(null);
      setHover(null);
      setNotice('Selection cancelled.');
      return;
    }
    if (e.key === 'Enter' || e.key === ' ') {
      place(p);
      return;
    }
    const step = 1;
    const x =
      p.x + (e.key === 'ArrowRight' ? step : e.key === 'ArrowLeft' ? -step : 0);
    const y =
      p.y + (e.key === 'ArrowUp' ? step : e.key === 'ArrowDown' ? -step : 0);
    const value = {
      id: selected,
      x: Math.max(0, Math.min(8 - pieces[selected].width, x)),
      y: Math.max(0, Math.min(5, y)),
    };
    setHover(value);
    setNotice(
      `Preview: column ${value.x + 1}, layer ${value.y + 1}. ${candidate(value) ? 'Ready to connect.' : 'Choose a supported, empty position.'}`,
    );
  }
  function brick(id: number, placed?: Placement) {
    const p = pieces[id];
    return (
      <button
        key={id}
        type="button"
        className={`direct-brick ${placed ? 'direct-placed' : ''} ${id === 8 ? 'direct-long' : ''} ${selected === id ? 'is-selected' : ''}`}
        style={{
          background: p.colour,
          ...(placed
            ? {
                left: `${(placed.x / 8) * 100}%`,
                bottom: `${(placed.y / 6) * 100}%`,
                width: `${(p.width / 8) * 100}%`,
                height: '16.6667%',
              }
            : { width: `${(p.width / 8) * 100}%` }),
        }}
        aria-label={`${p.name}${placed ? ', placed. Select to move or return to inventory.' : ', available.'}`}
        aria-pressed={selected === id}
        onPointerDown={(e) => pointerDown(e, id)}
        onClick={(e) => {
          if (suppressClick.current && e.detail !== 0) {
            suppressClick.current = false;
            return;
          }
          suppressClick.current = false;
          choose(id);
        }}
      >
        <span className="direct-studs" aria-hidden="true">
          {Array.from({ length: p.width }, (_, i) => (
            <i key={i} />
          ))}
        </span>
        <span aria-hidden="true">{id + 1}</span>
      </button>
    );
  }
  const validTarget = target && candidate(target);
  return (
    <div
      className="direct-prototype"
      onPointerMove={pointerMove}
      onPointerUp={pointerUp}
      onPointerCancel={() => {
        drag.current = null;
        setDragging(false);
        setCursor(null);
        setHover(null);
      }}
    >
      {dragging && cursor && (
        <div
          className="direct-drag-preview"
          aria-hidden="true"
          style={{
            left: cursor.x,
            top: cursor.y,
            width: cursor.width,
            height: cursor.height,
            background: pieces[cursor.id].colour,
          }}
        >
          <span className="direct-studs">
            {Array.from({ length: pieces[cursor.id].width }, (_, i) => (
              <i key={i} />
            ))}
          </span>
          {cursor.id + 1}
        </div>
      )}
      <fieldset className="direct-modes">
        <legend className="sr-only">Choose a building experience</legend>
        {(['Build', 'Adapt', 'Create'] as Mode[]).map((m) => (
          <button
            key={m}
            aria-pressed={mode === m}
            onClick={() => {
              setMode(m);
              setSelected(null);
              setHover(null);
              setNotice(
                m === 'Build'
                  ? 'Follow the outlines to make a gateway.'
                  : m === 'Adapt'
                    ? 'Build the archway with any colours. Match the shape of each space.'
                    : 'Place bricks anywhere. Green indicates a supported position; red indicates overlap or missing support. Both placements are allowed.',
              );
            }}
          >
            {m}
          </button>
        ))}
      </fieldset>
      <div className="direct-workspace">
        <div className="direct-build-panel">
          <div className="direct-panel-label">
            <span>
              <span className="sr-only">Construction area</span>
              <svg
                width="52"
                height="48"
                viewBox="0 0 52 48"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 43h25M10 43V7h9v36M10 7l9 9-9 9 9 9-9 9M5 7h41M19 7l22 10H19M41 17V32" />
                <path d="M10 7l4.5-4L19 7" />
                <circle cx="41" cy="38" r="6" fill="currentColor" />
              </svg>
            </span>
            <span>{state.length}/10</span>
          </div>
          <div
            ref={board}
            className={`direct-board ${dragging ? 'is-dragging' : ''}`}
            tabIndex={0}
            role="application"
            aria-roledescription="construction canvas"
            aria-label="Building area. Select a brick, then use arrow keys to position it and Enter to place. Escape cancels."
            onKeyDown={keyboard}
          >
            {mode !== 'Create' &&
              gateway
                .filter(
                  (slot) =>
                    mode === 'Adapt' || !state.some((p) => p.id === slot.id),
                )
                .map((slot) => (
                  <button
                    key={slot.id}
                    className="direct-slot"
                    aria-label={`Place brick ${slot.id + 1} in its matching outline`}
                    style={{
                      left: `${(slot.x / 8) * 100}%`,
                      bottom: `${(slot.y / 6) * 100}%`,
                      width: `${(pieces[slot.id].width / 8) * 100}%`,
                      height: '16.6667%',
                      borderColor: pieces[slot.id].colour,
                      backgroundColor: `${pieces[slot.id].colour}33`,
                    }}
                    onClick={() => {
                      if (selected !== null) place({ ...slot, id: selected });
                    }}
                  >
                    {mode === 'Build' && <span>{slot.id + 1}</span>}
                  </button>
                ))}
            {selected !== null && mode === 'Create' && (
              <div className="direct-cells" aria-hidden="true">
                {Array.from({ length: 48 }, (_, i) => {
                  const x = i % 8,
                    y = 5 - Math.floor(i / 8);
                  return (
                    <button
                      tabIndex={-1}
                      key={i}
                      aria-label={`Column ${x + 1}, layer ${y + 1}`}
                      onClick={() =>
                        place({
                          id: selected,
                          x: Math.min(x, 8 - pieces[selected].width),
                          y,
                        })
                      }
                    />
                  );
                })}
              </div>
            )}
            {state.map((p) => brick(p.id, p))}
            {target && mode !== 'Build' && (
              <span
                className={`direct-target ${validTarget ? '' : 'is-invalid'}`}
                style={{
                  left: `${(target.x / 8) * 100}%`,
                  bottom: `${(target.y / 6) * 100}%`,
                  width: `${(pieces[target.id].width / 8) * 100}%`,
                  height: '16.6667%',
                }}
                aria-hidden="true"
              >
              </span>
            )}
          </div>
        </div>
        <div className="direct-tray">
          <div className="direct-panel-label">
            <strong>Inventory</strong>
            <span>{remaining.length}/10</span>
          </div>
          <CornerUpLeft
            className="direct-pickup-arrow"
            size={48}
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <div className="direct-tray-pieces">
            {remaining.map((p) => brick(p.id))}
          </div>
          <button
            ref={bin}
            className="direct-bin"
            aria-label="Return selected brick to inventory"
            title="Return brick to inventory"
            onClick={() => {
              if (selected !== null) takeBack(selected);
            }}
          >
            <Trash2 size={30} aria-hidden="true" />
          </button>
        </div>
      </div>
      <output className="sr-only" aria-live="polite">
        {notice}
      </output>
      <p className="bww-small">
        Interactive concept prototype rooted in &quot;Teach-Test-Teach&quot;
        methodology. Not affiliated with LEGO in any capacity. For demonstrative
        purposes only.
      </p>
    </div>
  );
}
