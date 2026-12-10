import { Arrow, SectionHeading, socials } from './shared';
import '../../styles/experience.css';

const experience = [
  {
    date: '2025 — PRESENT',
    title: 'Independent software development',
    place: 'Projects & continuous development',
    description: 'Building full-stack applications, backend APIs and software products while exploring system design and application architecture.'
  },
  {
    date: '2025',
    title: 'Software engineering',
    place: 'Moringa School',
    description: 'Completed practical software engineering training focused on modern development workflows and application building.'
  },
  {
    date: '2024',
    title: 'Freelance software developer',
    place: 'Web applications & business systems',
    description: 'Built websites and business tools for SMEs, including backend APIs, authentication, inventory, sales and reporting workflows.'
  }
];

/* EXPERIENCE */

export default function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="section">
        <SectionHeading
          number="04"
          eyebrow="EXPERIENCE & LEARNING"
          title={
            <>
              Learning by
              <br />
              <em>building for real.</em>
            </>
          }
          description="A practical journey through software development, business systems and continuous learning."
        />

        <div className="experience-list">
          {experience.map((item, index) => (
            <article className="experience-row reveal" key={item.title}>
              <span className="experience-date">{item.date}</span>

              <div className="experience-content">
                <h3>{item.title}</h3>
                <span>{item.place}</span>
                <p>{item.description}</p>
              </div>

              <span className="experience-number">0{index + 1}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* CONTACT */

export function Contact() {
  return (
    <section className="contact-wrap" id="contact">
      <div className="section contact-section">
        <div className="contact-top reveal">
          <span>HAVE A GOOD PROBLEM?</span>
          <span>LET'S MAKE SOMETHING USEFUL.</span>
        </div>

        <h2 className="contact-title">
          <span className="contact-title-line">
            <span>LET'S BUILD</span>
          </span>
          <span className="contact-title-line is-outline">
            <span>SOMETHING</span>
          </span>
          <span className="contact-title-line">
            <span>
              THAT MATTERS<b className="hero-dot">.</b>
            </span>
          </span>
        </h2>

        <div className="contact-bottom reveal">
          <p>
            Have a role, a project or an interesting problem in mind?
            I'd like to hear about it.
          </p>

          <a className="contact-button" href="mailto:jrkabogo@gmail.com">
            START A CONVERSATION <Arrow />
          </a>
        </div>

        <div className="social-links reveal">
          {socials.map(({ label, href, Icon }) => (
            <a
              href={href}
              key={label}
              target={label === 'Email' ? undefined : '_blank'}
              rel="noreferrer"
            >
              <Icon />
              {label}
              <Arrow />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* FOOTER */

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <a href="#home" className="footer-logo">
          mk<span>.</span>
        </a>
        <span>© {new Date().getFullYear()} MKAY KABOGO</span>
        <span>DESIGNED & BUILT IN NAIROBI, KE</span>
        <a href="#home">BACK TO TOP ↑</a>
      </div>
    </footer>
  );
}