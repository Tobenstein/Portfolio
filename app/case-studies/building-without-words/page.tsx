import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { Fragment } from 'react';
import { chapters, references } from './content';
import {
  CulturalComparison,
  FeedbackComparison,
  AssemblySequence,
  Framework,
} from './diagrams';
import ConstructionPrototype from './prototype';
import DirectPrototype from './direct-prototype';
import './style.css';

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : 'http://localhost:3001',
  ),
  title: 'Building Without Words',
  description:
    'A research-informed investigation into culturally inclusive visual instruction, guided play and the development of creative confidence.',
  openGraph: {
    title: 'Building Without Words',
    description:
      'Designing instructional experiences that turn guidance into creative confidence.',
    images: [
      {
        url: '/portfolio/building-without-words.png',
        width: 1200,
        height: 630,
        alt: 'Colourful construction bricks and a partially built gateway: Build, Adapt, Create.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/portfolio/building-without-words.png'],
  },
};
function Cited({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[\d+(?:, \d+)*\]|\*[^*]+\*)/).map((part, i) =>
        part.startsWith('[') ? (
          <span key={i}>
            {part
              .slice(1, -1)
              .split(', ')
              .map((n) => (
                <sup key={n}>
                  <a
                    id={`cite-${n}`}
                    href={`#reference-${n}`}
                    aria-label={`Reference ${n}`}
                  >
                    [{n}]
                  </a>{' '}
                </sup>
              ))}
          </span>
        ) : part.startsWith('*') ? (
          <em key={i}>{part.slice(1, -1)}</em>
        ) : (
          part
        ),
      )}
    </>
  );
}
export default function BuildingWithoutWords() {
  return (
    <main className="portfolio-case bww-case">
      <nav className="case-breadcrumb" aria-label="Breadcrumb">
        <Link href="/education">← Education</Link>
        <Link href="/#expertise">Selected work ↗</Link>
      </nav>
      <article>
        <header className="dal-hero">
          <Image
            width={1200}
            height={630}
            unoptimized
            priority
            src="/portfolio/building-without-words.svg"
            alt="Original geometric illustration: two colourful brick pillars in progress, loose components and outlines suggesting a gateway or a tower."
          />
          <div className="dal-hero-copy">
            <p className="project-context">
              Independent design research · Learning experience design
            </p>
            <h1>Building Without Words</h1>
            <p>
              Designing instructional experiences that turn guidance into
              creative confidence.
            </p>
            <a className="bww-hero-link" href="#construction-prototype">
              Try the construction prototype ↓
            </a>
          </div>
        </header>
        <section className="dal-facts" aria-label="Project facts">
          {[
            ['Role', 'UX Researcher · Learning Experience Designer'],
            [
              'Methodology',
              'Practitioner reflection · Literature review · Research through design',
            ],
            ['Framework', 'Build · Adapt · Create'],
            ['Status', 'Independent research, proof of concept'],
          ].map(([label, value]) => (
            <div key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </section>
        <aside className="bww-disclosure">
          An independent design investigation using LEGO construction as a
          medium. Not commissioned by, affiliated with, endorsed by or created
          in partnership with LEGO. Illustrations and prototype are original
          creations or open-source artefacts.
        </aside>
        <section className="dal-section split">
          <div>
            <p className="section-index">The assignment</p>
            <h2>What happens when the instructions end?</h2>
          </div>
          <div>
            <p>
              Completing a model demonstrates that a learner can follow
              instructions. It doesn’t necessarily demonstrate that they
              understand what they’ve built, or that they have the confidence to
              build something else.
            </p>
            <p>
              Throughout my career in learning experience design, I’ve
              encountered a recurring problem: learners can become remarkably
              proficient at completing prescribed tasks without developing the
              confidence or understanding required to apply their knowledge
              independently.
            </p>
            <p>
              LEGO presents an interesting medium through which to investigate
              this problem. Its construction system offers enormous creative
              potential, while its visual instructions provide a structured
              entry point into that system.
            </p>
            <p>
              I wanted to explore the relationship between those two
              experiences.
            </p>
            <h3>Research question</h3>
            <blockquote>
              How might visual building instructions support learners across
              cultural, linguistic and cognitive differences while developing
              the confidence to engage in independent creative play?
            </blockquote>
            <h3>The thesis</h3>
            <p>
              Removing language from an instructional experience does not
              necessarily remove barriers to understanding. Effective visual
              instruction must account for cultural interpretation, cognitive
              load, emotional safety and learner autonomy. Instruction should
              provide a scaffold for independent exploration rather than merely
              a prescription for task completion.
            </p>
          </div>
        </section>
        <nav className="bww-contents" aria-label="Case study contents">
          <a href="#cultural-legibility">The research ↓</a>
          <a href="#framework">The framework ↓</a>
          <a href="#construction-prototype">The prototype ↓</a>
          <a href="#evaluation">Proposed evaluation ↓</a>
          <a href="#references">References ↓</a>
        </nav>
        {chapters.map((chapter) => (
          <Fragment key={chapter.id}>
            <section id={chapter.id} className="bww-chapter">
              <div className="bww-editorial">
                <div>
                  <p className="section-index">{chapter.label}</p>
                  <h2>{chapter.title}</h2>
                </div>
                <div>
                  {chapter.paragraphs.map((p, i) => (
                    <p key={i}>
                      <Cited text={p} />
                    </p>
                  ))}
                </div>
              </div>
              <aside className="bww-implications">
                <h3>Design implications</h3>
                <ul>
                  {chapter.implications.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </aside>
              {chapter.id === 'cultural-legibility' && <CulturalComparison />}
              {chapter.id === 'emotional-safety' && <FeedbackComparison />}
              {chapter.id === 'sequencing' && <AssemblySequence />}
            </section>
          </Fragment>
        ))}
        <section className="dal-section split">
          <div>
            <p className="section-index">Personal context</p>
            <h2>There was always something else I wanted to build.</h2>
          </div>
          <div>
            <p>
              As a child, I found the distinction between structured and
              unstructured construction play frustrating.
            </p>
            <p>
              I could follow the instructions and reproduce the model on the
              box, or I could abandon the instructions entirely and build
              something of my own.
            </p>
            <p>
              The second option was exciting, but it came with uncertainty. Did
              I have the right pieces? Would my idea actually work? Could I
              build something as impressive as the model I had been shown?
            </p>
            <p>
              I loved the colours, the shapes, the tactile qualities of the
              bricks and the sheer number of possibilities they represented.
            </p>
            <p>
              Unless, of course, one of those bricks had been left on the
              carpet.
            </p>
            <p>
              What I wanted was a bridge between the confidence of completing a
              prescribed model and the excitement of creating something
              independently.
            </p>
          </div>
        </section>
        <section id="framework">
          <p className="section-index">The proposed framework</p>
          <h2>Build. Adapt. Create.</h2>
          <p>
            A bridge between prescribed assembly and independent exploration.
            This proposal brings together my practitioner observations and the
            academic literature; it is a design hypothesis, not a validated
            learning model.
          </p>
          <Framework />
        </section>
        <section id="construction-prototype">
          <p className="section-index">The Path to Free Play</p>
          <h2>
            10 bricks, 10<sup>10</sup> possibilities
          </h2>
          <p>
            A simple three-step activation of the principles discussed in this
            study.
          </p>
          <p>
            Step one: model the desired outcome. In this case, a constructed
            archway.
          </p>
          <p>
            Step two: guided practice with minimal emphasis on correction(s).
          </p>
          <p>
            Step three: free play. Build the archway if you want to, or don’t.
          </p>
          <p>“It’s your choice.” - Chef Marco Pierre White</p>
          <div className="bww-draft-copy">
            <p className="section-index">The pros and cons of AI.</p>
            <p>
              There is massive demand for the integration of AI in workflows and
              prototyping. I use AI to help me prototype, including this case
              study. As an experiment-within-a-case study, I gave an AI chatbot
              instructions for what I wanted in a prototype with the intention
              of refinement. Just to underscore the critical need for humans in
              the design and research process, here is what AI came up with.
            </p>
          </div>
          <div className="bww-prototype-version">
            <h3>AI version</h3>
            <ConstructionPrototype />
          </div>
          <div className="bww-draft-copy">
            <p className="section-index">Commentary</p>
            <p>
              For a prototype of a <em>non-verbal activity</em>, it’s a bit
              verbose. Below is the human-engineered version with improved focus
              on the overall goal of the exercise, and a further example of why
              we need humans for projects focused on human behaviour.
            </p>
          </div>
          <div className="bww-prototype-version">
            <h3>My version</h3>
            <DirectPrototype />
          </div>
        </section>
        <section id="evaluation">
          <p className="section-index">Proposed evaluation methodology</p>
          <h2>How would I know if it works?</h2>
          <p>
            The framework requires empirical evaluation in order to identify
            gaps, shortcomings, and opportunities for refinement. I would begin
            with formative adult usability testing to identify problems with the
            controls, diagrams and task instructions before undertaking research
            involving children.
          </p>
          <p>
            In a clinical study, I would use equivalent component inventories,
            comparable task difficulty and equivalent total session durations
            where practical. A digital version would be retained for
            accessibility purposes.
          </p>
          <p className="bww-phases-intro">The study would focus on three phases:</p>
          <div className="bww-three bww-conditions">
            {[
              [
                'Conventional guidance',
                'Guided assembly followed by an independent challenge.',
              ],
              [
                'Unguided construction',
                'Unguided construction followed by an independent challenge.',
              ],
              [
                'Build–Adapt–Create',
                'The proposed framework followed by an independent challenge.',
              ],
            ].map(([title, copy]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            ))}
          </div>
          <p>
            The initial proposed audience is children aged 7–12 with varying
            levels of interest in play related to construction. (Reminder: this
            is a proposed research population, not an existing participant
            sample.)
          </p>
          <p>
            Research involving minors must include appropriate ethical review
            where required, informed parental or guardian consent,
            age-appropriate assent, safeguarding procedures and privacy
            protection.
          </p>
          <div className="bww-two">
            <div>
              <h3>Proposed measures</h3>
              <ul>
                {[
                  'Willingness to begin an independent challenge.',
                  'Independent task completion.',
                  'Correct interpretation of visual instructions.',
                  'Requests for assistance.',
                  'Recovery following construction errors.',
                  'Application of previously demonstrated techniques to a new task.',
                  'Self-reported confidence using age-appropriate measures.',
                  'Observed engagement and enjoyment.',
                ].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>What the evidence would—and wouldn’t—say</h3>
              <p>
                This is a proposal for a qualitative study focused on child
                behaviour. Observations are subject to contextual
                interpretation, analysis, inference, and conclusion. I would
                distinguish observable behaviour from inferred emotional states.
                Asking for help is an observation; anxiety is an interpretation
                that requires further evidence.
              </p>
              <p>
                Time on task would not be treated as an independent measure of
                learning. Confidence, transfer and enjoyment need their own
                measures.
              </p>
              <p>
                No participant study has been conducted for this concept. There
                are no claimed usability scores, statistical findings or
                commercial outcomes. The public prototype collects no analytics
                of any user in any capacity.
              </p>
            </div>
          </div>
        </section>
        <section className="dal-results">
          <p className="section-index">Notes and Summary:</p>
          <h2>
            The objective isn’t the model. It’s the confidence to build another
            one.
          </h2>
          <p>
            Completing one task should inspire confidence to complete the next.
          </p>
          <p>
            As designers, we strive to create experiences that provide a sense
            of accomplishment and pride. But the value of an instructional
            experience extends beyond the completion of the immediate task.
          </p>
          <p>
            It should also provide the learner with the courage to attempt
            something more ambitious.
          </p>
          <p>
            The question I want a learner to ask after completing a challenge
            isn’t simply, “What comes next?”
          </p>
          <p>It’s:</p>
          <p className="bww-final-quote">
            “If I can do this, what else can I do?”
          </p>
        </section>
        <section id="references" className="bww-references">
          <p className="section-index">Academic references</p>
          <ol>
            {references.map((reference, i) => (
              <li key={reference.url} id={`reference-${i + 1}`}>
                <p>{reference.text}</p>
                <a href={reference.url}>
                  Read publication <span className="sr-only">{i + 1}</span> ↗
                </a>{' '}
                <a
                  href={`#cite-${i + 1}`}
                  aria-label={`Return to citation ${i + 1}`}
                >
                  ↩ Return to citation
                </a>
              </li>
            ))}
          </ol>
        </section>
      </article>
      <div className="case-ending">
        <Link className="button" href="/#expertise">
          Explore more work ↗
        </Link>
      </div>
    </main>
  );
}
