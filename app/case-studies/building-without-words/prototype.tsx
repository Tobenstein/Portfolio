'use client';
import { useState } from 'react';
import BrickScene from './brick-scene';
import {
  gateway,
  pieces,
  isValid,
  nextPlacement,
  type Placement,
} from './construction';
type Mode = 'Build' | 'Adapt' | 'Create';
export default function ConstructionPrototype() {
  const [mode, setMode] = useState<Mode>('Build');
  const [step, setStep] = useState(0);
  const [adapt, setAdapt] = useState<Placement[]>(gateway);
  const [history, setHistory] = useState<Placement[][]>([[]]);
  const [selected, setSelected] = useState(0);
  const [column, setColumn] = useState(0);
  const [hints, setHints] = useState(false);
  const [message, setMessage] = useState(
    'Choose any mode. You can return for help at any time.',
  );
  const created = history[history.length - 1];
  const state =
    mode === 'Build'
      ? gateway.slice(0, step)
      : mode === 'Adapt'
        ? adapt
        : created;
  const candidate = nextPlacement(created, selected, column);
  const next = gateway[step];
  function place() {
    if (candidate) {
      setHistory([...history, [...created, candidate]]);
      setMessage(
        `${pieces[selected].name} connected at column ${column + 1}, layer ${candidate.y + 1}.`,
      );
      const remaining = pieces.find(
        (p) => p.id !== selected && !created.some((q) => q.id === p.id),
      );
      if (remaining) setSelected(remaining.id);
    }
  }
  function remove() {
    const rest = created.filter((p) => p.id !== selected);
    if (rest.length < created.length && isValid(rest)) {
      setHistory([...history, rest]);
      setMessage('Component returned to the inventory.');
    }
  }
  return (
    <div className="bww-prototype">
      <fieldset className="bww-modes">
        <legend className="sr-only">Construction mode</legend>
        {(['Build', 'Adapt', 'Create'] as Mode[]).map((m) => (
          <button
            key={m}
            aria-pressed={mode === m}
            onClick={() => {
              setMode(m);
              setMessage(
                `${m} mode. Your work in each mode is kept while you explore.`,
              );
            }}
          >
            {m}
          </button>
        ))}
      </fieldset>
      <div className="bww-workbench">
        <div>
          <BrickScene
            state={state}
            ghost={
              mode === 'Build'
                ? next
                : mode === 'Create'
                  ? candidate
                  : undefined
            }
            highlight={
              mode === 'Build' ? step - 1 : mode === 'Adapt' ? 9 : selected
            }
            label={`${mode} construction, ${state.length} of 10 pieces placed. ${state.map((p) => `Piece ${p.id + 1} at column ${p.x + 1}, layer ${p.y + 1}`).join('; ')}.`}
          />
          <p className="bww-small">
            Front view · two studs deep · numbered pieces, not colour alone.
            Dashed outline = suggested placement.
          </p>
        </div>
        <div className="bww-controls">
          {mode === 'Build' && (
            <>
              <h3>Build a gateway</h3>
              <p>
                {step === 10
                  ? 'The gateway is complete. Try adapting the crown, or make something of your own.'
                  : `Place piece ${next.id + 1}: ${pieces[next.id].name}, at column ${next.x + 1}, layer ${next.y + 1}. Keep the studs facing upwards and press onto ${next.y === 0 ? 'the level surface' : 'the supporting pieces'}.`}
              </p>
              <p>
                Step {step} of 10 · {10 - step} pieces available
              </p>
              <div className="bww-actions">
                <button disabled={step === 0} onClick={() => setStep(step - 1)}>
                  ← Previous
                </button>
                <button
                  disabled={step === 10}
                  onClick={() => setStep(step + 1)}
                >
                  Next →
                </button>
              </div>
              <details>
                <summary>Preview the completed structure</summary>
                <BrickScene
                  state={gateway}
                  label="Completed gateway: two four-brick pillars support an eight-stud bridge, with a crown at its centre."
                />
              </details>
            </>
          )}
          {mode === 'Adapt' && (
            <>
              <h3>One crown. Several possibilities.</h3>
              <p>
                Keep the gateway intact and reposition piece 10 along its
                bridge. Each position connects the same two-stud crown to the
                supported beam.
              </p>
              <label>
                Position of crown
                <select
                  value={adapt[9].x}
                  onChange={(e) => {
                    setAdapt([
                      ...gateway.slice(0, 9),
                      { id: 9, x: Number(e.target.value), y: 5 },
                    ]);
                    setMessage(
                      'Crown repositioned. All ten components remain connected.',
                    );
                  }}
                >
                  {Array.from({ length: 7 }, (_, x) => (
                    <option key={x} value={x}>
                      Column {x + 1}
                      {x === 0
                        ? ' · left tower'
                        : x === 3
                          ? ' · central crown'
                          : x === 6
                            ? ' · right tower'
                            : ''}
                    </option>
                  ))}
                </select>
              </label>
              <button
                onClick={() => {
                  setAdapt(gateway);
                  setMessage('Original gateway restored.');
                }}
              >
                Reset adaptation
              </button>
            </>
          )}
          {mode === 'Create' && (
            <>
              <h3>What could welcome a tiny traveller?</h3>
              <p>
                Make a gateway, a lookout or something else. Use as many of the
                ten pieces as you like. There is no score and no single right
                appearance.
              </p>
              <label>
                Component
                <select
                  value={selected}
                  onChange={(e) => setSelected(Number(e.target.value))}
                >
                  {pieces.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.id + 1}. {p.name}{' '}
                      {created.some((q) => q.id === p.id)
                        ? '— placed'
                        : '— available'}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Starting column
                <select
                  value={column}
                  onChange={(e) => setColumn(Number(e.target.value))}
                >
                  {Array.from({ length: 8 }, (_, x) => (
                    <option key={x} value={x}>
                      {x + 1}
                    </option>
                  ))}
                </select>
              </label>
              <div className="bww-actions">
                <button onClick={place} disabled={!candidate}>
                  Place component
                </button>
                <button
                  onClick={remove}
                  disabled={
                    !created.some((p) => p.id === selected) ||
                    !isValid(created.filter((p) => p.id !== selected))
                  }
                >
                  Return to inventory
                </button>
                <button
                  disabled={history.length === 1}
                  onClick={() => {
                    setHistory(history.slice(0, -1));
                    setMessage('Last change undone.');
                  }}
                >
                  Undo
                </button>
                <button
                  disabled={created.length === 0}
                  onClick={() => {
                    setHistory([...history, []]);
                    setMessage('Workspace cleared. Undo can restore it.');
                  }}
                >
                  Reset
                </button>
              </div>
              <p className="bww-small">
                {candidate
                  ? `Preview: column ${column + 1}, layer ${candidate.y + 1}.`
                  : created.some((p) => p.id === selected)
                    ? 'This piece is already placed. Return it to the inventory before moving it; remove any pieces it supports first.'
                    : 'Try another column, or build equal-height supports for the bridge. This position cannot support the selected component.'}
              </p>
            </>
          )}
          {mode !== 'Build' && (
            <>
              <button aria-expanded={hints} onClick={() => setHints(!hints)}>
                {hints ? 'Hide' : 'Show'} optional hint
              </button>
              {hints && (
                <p className="bww-hint">
                  Start with a broad foundation. Match the heights of two
                  pillars before connecting the long bridge. Return to Build
                  whenever you want to see the technique.
                </p>
              )}
            </>
          )}
        </div>
      </div>
      <output aria-live="polite" className="bww-status">
        {message}
      </output>
      <details open>
        <summary>
          Inventory · {10 - state.length} of 10 pieces available
        </summary>
        <ul className="bww-inventory">
          {pieces.map((p) => (
            <li key={p.id}>
              <span style={{ background: p.colour }} aria-hidden="true" />
              {p.id + 1}. {p.name} —{' '}
              {state.some((q) => q.id === p.id) ? 'placed' : 'available'}
            </li>
          ))}
        </ul>
      </details>
      <p className="bww-small">
        Interactive conceptual prototype, not a validated educational product.
        This is a constrained, single-plane construction demonstration, not
        unrestricted 3D building. Components snap to the highest supported
        layer; small bricks require full support and the bridge requires support
        at both ends. All pieces are two studs deep. Rotation, cantilevers and
        physical stress simulation are outside this prototype. Work stays in
        this browser session only; no prototype analytics are collected.
      </p>
    </div>
  );
}
