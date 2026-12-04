import MailIcon from './mail-icon';
import './landing.css';
import Image from 'next/image';

const caseStudies = [
  { name: 'Building Without Words', category: 'Learning experience design · Play systems', title: 'Turning guidance into creative confidence', description: 'A research-informed investigation into culturally inclusive visual instruction, guided play and the development of creative confidence.', image: '/portfolio/building-without-words.svg', alt: 'Original illustration of colourful construction bricks and a gateway in progress', href: '/case-studies/building-without-words' },
  { name: 'Dalhousie University', category: 'Medical education', title: 'Designing Trauma-Informed Medical Education at Scale', description: 'Turning sensitive clinical knowledge into a repeatable system built around consent, clarity and patient agency.', image: '/portfolio/dal-clinical-setup.jpg', alt: 'Clinical teaching setup at Dalhousie University', href: '/case-studies/curriculum-design' },
  { name: 'WCF', category: 'Game design', title: 'Designing for the Rematch', description: 'A mobile wrestling trading card game designed around familiar systems, short-session battles and long-term engagement.', image: '/portfolio/wcf-battle-preview.jpg', alt: 'WCF wrestling card game battle prototype', href: '/case-studies/wcf' },
  { name: 'Tobytube', category: 'Personal project · Film systems', title: 'Feeding Passion with Spite', description: 'A streaming platform that catalogues thousands of films, turning a love of cinema into a world of discovery.', image: '/portfolio/tt-crowells-reimagined.webp', alt: 'Tobytube imagined as an after-dark video shop', href: '/case-studies/tobytube' },
];

export default function Home() {
  return <main className="landing-refresh">
    <section className="landing-hero" aria-labelledby="landing-title">
      <Image className="landing-portrait" src="/portfolio/rob-portrait.jpg" alt="Rob Perry" width={432} height={432} quality={100} fetchPriority="high" />
      <h1 id="landing-title">Accessible designs.<br/>Measurable <em>impact</em>.</h1>
      <p className="landing-introduction">AI-fluent Senior UX Designer and Researcher, Educational Designer, and former Emergency First Responder. Finding facts, turning them into actionable insights, and improving experiences across multiple industries for 10 years (just check out the variety below!).</p>
      <a className="button landing-mail" href="mailto:robperryinc@protonmail.com">Talk to Me <MailIcon/></a>
    </section>
    <aside className="portfolio-progress" aria-labelledby="portfolio-progress-heading">
      <h2 id="portfolio-progress-heading">The data says I have 9 seconds to get your attention.</h2>
      <p>So I'm going to use 2 of them to let you know that this portfolio is a work in progress with updates coming daily as my projects continue to develop.<br/>But hey, I'm a work in progress too, so it all equals out.</p>
    </aside>
    <section className="section landing-studies" id="expertise" aria-labelledby="case-studies-heading">
      <p className="eyebrow">SELECTED WORK</p>
      <h2 id="case-studies-heading">Case studies</h2>
      <div className="landing-study-stack">{caseStudies.map((project) =>
        <a className="landing-study" key={project.name} href={project.href} aria-label={`Read the ${project.name} case study`}>
          <div className="landing-study-copy">
            <p className="eyebrow">{project.category}</p>
            <h3>{project.name}</h3>
            <h4>{project.title}</h4>
            <p>{project.description}</p>
            <span className="text-link">Read the case study</span>
          </div>
          <div className="landing-study-image"><img src={project.image} alt={project.alt} loading="lazy" /></div>
        </a>
      )}</div>
    </section>
    <section className="section landing-about" aria-labelledby="landing-about-heading">
      <div>
        <h2 id="landing-about-heading"><a href="/about">About Me</a></h2>
        <div className="intro home-intro"><p>I'm Rob, a Senior UX Designer and Researcher with a decade of experience. I've worked with organisations in Ireland, Spain, Czechia, South Korea, Japan, and Canada to create intuitive, accessible, and <em>critical</em> systems for millions of users.</p><p>My portfolio isn't a gallery of pretty UI designs - it's a record of systems and experiences I've helped build. Some of them turned out to be better learning experiences than finished products, but there is no growth without failure. Those learning experiences have helped shape me into the agile designer I am today.</p><p>You're here because you're in the market for a fresh pair of eyes to help push your business or product into the future. We can do that together. Have a look at some of my projects, then contact me via email or telephone (I'm old enough to not be afraid of a phone call).</p></div>
        <a className="text-link" href="/about">My experience &amp; approach <span aria-hidden="true">↗</span></a>
      </div>
      <figure className="landing-shore"><img src="/portfolio/shore.jpg" alt="Rob standing beside a quiet shore, with a weathered rowing boat in the foreground" width="576" height="576" loading="lazy"/><figcaption>Kespukwitk, Mi'kma'ki. Photo credit: Hilary Perry</figcaption></figure>
    </section>
    <section className="section landing-faq" id="faq" aria-labelledby="faq-heading">
      <div className="landing-faq-inner">
        <p className="eyebrow">A FEW THINGS YOU MIGHT BE WONDERING</p>
        <h2 id="faq-heading">Frequently asked questions</h2>
        <div className="landing-faq-list">
          <details><summary>What tools and software do you use for UX design?</summary><p>I use Figma and Canva for early drafts (sometimes MS Paint if it will work), Notion to keep track of research and documents, and a combination of Adobe and DaVinci Resolve for visual and A/V production. I've been a Linux user for nearly 20 years, and am familiar with GIMP and other open-source tools as well (Ubuntu Studio is my ride-or-die).</p></details>
          <details><summary>How do you use AI in your workflow?</summary><p>Sparingly, and where necessary. AI is great for manipulating data, creating a quick prototype, or writing code (for me, someone who can't write code), but you can't outsource taste and usability. I catch Claude and ChatGPT making bad calls all the time. The machine will only ever be as smart as its creator, and that's about as damning a statement as I can make.</p></details>
          <details><summary>What is your design process?</summary><p>I follow the Double Diamond from discovery to launch. I like collaborating with stakeholders and investors, other designers, and developers to understand both the goals of the process and the technical constraints we must work with. I don't make promises to our stakeholders that our dev team can't keep.</p></details>
          <details><summary>How do you measure the success of your designs?</summary><p>By asking the day one question: what is our goal? Do we want to boost engagement, increase revenue, or simply explore a two-way door? We can always turn to our analytics and ask Skynet to reveal any patterns we might have missed.</p></details>
        </div>
      </div>
    </section>
  </main>;
}
