/* eslint-disable jsx-a11y/prefer-tag-over-role -- Inline SVG needs an image role to expose its accessible description. */
import { Phone, Smartphone, MessageCircle } from 'lucide-react';
import BrickScene from './brick-scene';
export function CulturalComparison() {
  return (
    <figure className="bww-figure">
      <div className="bww-three">
        <div>
          <Phone size={70} strokeWidth={1} />
          <h3>A convention?</h3>
          <p>
            Using symbols to represent &quot;common&quot; objects assumes 1.
            that they are universally common and 2. the intent behind the symbol
            can be easily understood.
          </p>
        </div>
        <div>
          <Smartphone size={70} strokeWidth={1} />
          <h3>A new standard?</h3>
          <p>
            An object may be common, but an outline as a symbol does not
            inherently provide meaning, context, or actions.
          </p>
        </div>
        <div>
          <svg
            viewBox="0 0 220 110"
            role="img"
            aria-label="Two people speaking to each other using phones"
          >
            <g fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="35" cy="30" r="13" />
              <path d="M12 95V68Q35 48 58 68V95M35 65L60 40" />
              <rect x="56" y="22" width="12" height="25" rx="2" />
              <circle cx="180" cy="30" r="13" />
              <path d="M157 95V68Q180 48 203 68V95M180 65L154 40" />
              <rect x="145" y="22" width="12" height="25" rx="2" />
              <path
                d="M78 35Q110 5 137 35M78 44Q110 14 137 44"
                strokeDasharray="4 4"
              />
            </g>
          </svg>
          <h3>Context</h3>
          <p>
            People, devices, and a sharing of information clarify the context
            and relationship between people and symbols.
          </p>
        </div>
      </div>
    </figure>
  );
}
function Correction({ supportive = false }: { supportive?: boolean }) {
  return (
    <svg
      viewBox="0 0 300 165"
      role="img"
      aria-label={
        supportive
          ? 'The same misaligned brick can move left, then down to connect.'
          : 'A misaligned brick accompanied by a punitive cross.'
      }
    >
      <path d="M35 145H265" stroke="#133a32" />
      <rect x="80" y="110" width="90" height="34" rx="3" fill="#38768a" />
      <path d="M90 110v-5h20v5m25 0v-5h20v5" fill="#38768a" stroke="#133a32" />
      <rect
        x="125"
        y="35"
        width="90"
        height="34"
        rx="3"
        fill="#d0a43a"
        stroke="#133a32"
        strokeDasharray="5 4"
      />
      {supportive ? (
        <g fill="none" stroke="#164c3d" strokeWidth="3">
          <path d="M155 80H95V99m-7-9 7 9 7-9" />
          <rect
            x="80"
            y="75"
            width="90"
            height="34"
            strokeDasharray="3 4"
            strokeWidth="1"
          />
        </g>
      ) : (
        <path d="m235 35 25 25m0-25-25 25" stroke="#963d32" strokeWidth="5" />
      )}
    </svg>
  );
}
export function FeedbackComparison() {
  return (
    <figure className="bww-figure">
      <div className="bww-two">
        <div>
          <p className="section-index">Concept A · punitive correction</p>
          <Correction />
          <h3>“Wrong. Try again.”</h3>
          <p>
            Judgement replaces information. The learner still has to work out
            what to change.
          </p>
        </div>
        <div>
          <p className="section-index">Concept B · supportive recovery</p>
          <Correction supportive />
          <h3>“Try lining up these edges.”</h3>
          <p>
            A reversible adjustment: move left, align the studs, then press
            down. Help without a verdict.
          </p>
        </div>
      </div>
      <figcaption>Conceptual designs, not tested interfaces.</figcaption>
    </figure>
  );
}
export function AssemblySequence() {
  return (
    <figure className="bww-figure">
      <ol className="bww-sequence">
        <li>
          <BrickScene
            numbers={{ 2: 2 }}
            highlightGap={12}
            state={[
              { id: 0, x: 0, y: 0 },
              { id: 2, x: 5, y: 0 },
            ]}
            label="Two separate two-by-two bricks, numbered 1 and 2, on a level surface."
          />
          <h3>1. Available components</h3>
          <p>Two bricks from the same inventory.</p>
        </li>
        <li>
          <BrickScene
            numbers={{ 2: 2 }}
            highlightGap={12}
            state={[
              { id: 0, x: 2, y: 0 },
              { id: 2, x: 2, y: 1 },
            ]}
            label="Goal preview: brick 2 connected directly above brick 1."
          />
          <h3>2. Preview the outcome</h3>
          <p>A two-brick pillar. This is the goal, not the current state.</p>
        </li>
        <li>
          <BrickScene
            numbers={{ 2: 2 }}
            highlightGap={12}
            state={[
              { id: 0, x: 0, y: 0 },
              { id: 2, x: 5, y: 0 },
            ]}
            highlight={2}
            label="Identify yellow brick 2 using its number and highlighted outline."
          />
          <h3>3. Identify the component</h3>
          <p>Find piece 2 by its number, shape and outline.</p>
        </li>
        <li>
          <BrickScene
            numbers={{ 2: 2 }}
            highlightGap={12}
            state={[{ id: 0, x: 0, y: 0 }]}
            ghost={{ id: 2, x: 0, y: 1 }}
            label="Align brick 2 directly above brick 1, studs facing up. Dashed outline indicates proposed placement."
          />
          <h3>4. Orient and place</h3>
          <p>Studs up. Match the edges. Dashed = intended position.</p>
        </li>
        <li>
          <BrickScene
            numbers={{ 2: 2 }}
            highlightGap={12}
            state={[
              { id: 0, x: 0, y: 0 },
              { id: 2, x: 0, y: 1 },
            ]}
            highlight={2}
            label="Brick 2 pressed down onto brick 1. Both footprints align."
          />
          <h3>5. Connect</h3>
          <p>Press down to connect the aligned studs and underside.</p>
        </li>
        <li>
          <BrickScene
            numbers={{ 2: 2 }}
            highlightGap={12}
            state={[
              { id: 0, x: 0, y: 0 },
              { id: 2, x: 0, y: 1 },
            ]}
            label="Completed two-brick pillar, matching the goal preview."
          />
          <h3>6. Recognise completion</h3>
          <p>The pillar matches the preview. A clear stopping point.</p>
        </li>
      </ol>
      <figcaption>
        Instructional sequence for stacking blocks. The numbers show the blocks
        in sequence of priority and orientation. Perspective remains consistent.
        The goal preview is explicitly separate from the final assembly.
      </figcaption>
    </figure>
  );
}
export function Framework() {
  return (
    <figure className="bww-figure bww-framework">
      <div className="bww-three">
        {[
          [
            'Build',
            'Establish foundational competence through clear, achievable assembly instructions.',
            'The learner encounters component recognition, orientation, connection and structural relationships.',
          ],
          [
            'Adapt',
            'Introduce bounded creative decisions.',
            'The learner modifies a completed structure using available components. Optional visual hints remain accessible. Multiple solutions are valid.',
          ],
          [
            'Create',
            'Present an open-ended construction challenge that draws on previously introduced principles.',
            'The learner determines the appearance and structure of the solution. Guidance remains available but does not prescribe a single outcome.',
          ],
        ].map(([title, intro, copy], i) => (
          <div key={title}>
            <span className="bww-stage">
              {i + 1} {i < 2 ? '↔' : ''}
            </span>
            <h3>{title}</h3>
            <p>{intro}</p>
            <p>{copy}</p>
            <span className="bww-dependence">
              {
                [
                  'Detailed guidance',
                  'Optional hints',
                  'Learner-led decisions',
                ][i]
              }
            </span>
          </div>
        ))}
      </div>
      <p className="bww-direction">
        Less instructional dependence → More creative autonomy
      </p>
      <p className="bww-return">
        <MessageCircle size={22} aria-hidden="true" /> Return to any stage or
        request assistance at any point.
      </p>
      <figcaption>
        Build · Adapt · Create is an original conceptual framework informed by
        practitioner reflection and the cited literature. It has not been
        academically validated. These are connected modes of support, not a
        compulsory difficulty ladder.
      </figcaption>
    </figure>
  );
}
