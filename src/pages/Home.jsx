import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiX
} from 'react-icons/fi';

import projects from '../data/projects';
import heroVideo from '../images/hero.mp4';
import '../styles/home.css';

gsap.registerPlugin(ScrollTrigger);

/*
  Set to true to make the SCROLL control the video frames
  (video is paused and its currentTime follows your scroll).
  For smooth results, encode the video with every frame as a keyframe:
  ffmpeg -i in.mp4 -g 1 -an -movflags +faststart out.mp4
*/
const SCRUB_VIDEO = false;

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const image = (id, width = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

const fallbackImage = image('photo-1460925895917-afdab827c52f');

const projectImages = {
  Wigs4U: image('photo-1529139574466-a303027c1d8b'),
  'One Percent': image('photo-1558655146-d09347e92766'),
  'Dzein Rentals': image('photo-1503376780353-7e6692767b70'),
  'Sip Sync': image('photo-1514362545857-3bc16c4c7d1b')
};

const navItems = [
  { label: 'Home', href: '#home', note: 'Start here' },
  { label: 'Work', href: '#work', note: 'Selected projects' },
  { label: 'About', href: '#about', note: 'How I think' },
  { label: 'Expertise', href: '#expertise', note: 'Tools & craft' },
  { label: 'Experience', href: '#experience', note: 'The journey so far' },
  { label: 'Contact', href: '#contact', note: "Let's talk" }
];

const skills = [
  {
    number: '01',
    title: 'Backend engineering',
    description: 'Python, Django, FastAPI, REST APIs, authentication and application architecture.'
  },
  {
    number: '02',
    title: 'Frontend development',
    description: 'React, JavaScript, Vite, responsive interfaces and interactive experiences.'
  },
  {
    number: '03',
    title: 'Data & persistence',
    description: 'PostgreSQL, SQLite, SQLAlchemy, database design and data modelling.'
  },
  {
    number: '04',
    title: 'Tools & delivery',
    description: 'Git, GitHub, Docker, Linux, deployment and practical problem solving.'
  }
];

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

const socials = [
  { label: 'GitHub', href: 'https://github.com/codewithmkay', Icon: FiGithub },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/codewithmkay', Icon: FiLinkedin },
  { label: 'Email', href: 'mailto:jrkabogo@gmail.com', Icon: FiMail }
];

const marqueeWords = [
  'SOFTWARE ENGINEERING',
  'BACKEND SYSTEMS',
  'FULL-STACK DEVELOPMENT',
  'PRODUCT THINKING',
  'DIGITAL EXPERIENCES'
];

const aboutStatement =
  'I like understanding how things work, then building something that makes them work better.';

function Arrow() {
  return <FiArrowUpRight aria-hidden="true" />;
}

function useNairobiTime() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString('en-GB', {
          timeZone: 'Africa/Nairobi',
          hour: '2-digit',
          minute: '2-digit'
        })
      );

    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return time;
}

/* TOP NAVIGATION */

function TopBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`topbar ${scrolled ? 'is-scrolled' : ''}`}>
      <a href="#home" className="topbar-logo" aria-label="MKay home">
        <span className="logo-text">
          mk<span>.</span>
        </span>
      </a>

      <div className="topbar-availability">
        <span className="availability-indicator" />
        <span>AVAILABLE FOR PROJECTS</span>
      </div>

      <div className="topbar-location">
        <span>NAIROBI, KE</span>
        <span className="location-arrow">↗</span>
      </div>
    </header>
  );
}

/* BOTTOM NAVIGATION + MENU */

function BottomNavigation({ active }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const time = useNairobiTime();

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('keydown', closeOnEscape);
    document.body.classList.toggle('menu-is-open', menuOpen);

    return () => {
      window.removeEventListener('keydown', closeOnEscape);
      document.body.classList.remove('menu-is-open');
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div
        className={`menu-overlay ${menuOpen ? 'menu-visible' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="menu-overlay-heading">
          <span>EXPLORE THE SITE</span>
          <span>MKAY / 2026</span>
        </div>

        <nav className="menu-overlay-links" aria-label="Full navigation">
          {navItems.map((item, index) => (
            <a
              href={item.href}
              key={item.label}
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
              className={active === item.href.slice(1) ? 'menu-link-active' : ''}
              style={{ '--menu-index': index }}
            >
              <span className="menu-item-number">0{index + 1}</span>
              <span className="menu-item-label">{item.label}</span>
              <span className="menu-item-note">{item.note}</span>
              <Arrow />
            </a>
          ))}
        </nav>

        <aside className="menu-aside">
          <div className="menu-aside-block">
            <span className="menu-aside-label">STATUS</span>
            <p className="menu-aside-status">
              <span className="availability-indicator" />
              Open to projects & roles
            </p>
          </div>

          <div className="menu-aside-block">
            <span className="menu-aside-label">SAY HELLO</span>
            <a
              className="menu-aside-email"
              href="mailto:jrkabogo@gmail.com"
              tabIndex={menuOpen ? 0 : -1}
            >
              jrkabogo@gmail.com <Arrow />
            </a>
          </div>

          <div className="menu-aside-block">
            <span className="menu-aside-label">ELSEWHERE</span>
            <div className="menu-aside-socials">
              {socials
                .filter((s) => s.label !== 'Email')
                .map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    tabIndex={menuOpen ? 0 : -1}
                  >
                    <Icon /> {label}
                  </a>
                ))}
            </div>
          </div>

          <div className="menu-aside-block">
            <span className="menu-aside-label">LOCAL TIME</span>
            <p className="menu-aside-time">
              {time || '--:--'} <small>NAIROBI · EAT</small>
            </p>
          </div>
        </aside>

        <div className="menu-overlay-footer">
          <span>SOFTWARE DEVELOPER</span>
          <span>NAIROBI, KENYA</span>
        </div>
      </div>

      <nav className="bottom-dock" aria-label="Quick navigation">
        <a
          href="#home"
          className={`dock-logo ${active === 'home' ? 'dock-active' : ''}`}
          onClick={closeMenu}
          aria-label="Back to top"
        >
          m.
        </a>

        <div className="dock-links">
          {[
            { label: 'Work', href: '#work' },
            { label: 'About', href: '#about' },
            { label: 'Expertise', href: '#expertise' }
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={active === item.href.slice(1) ? 'dock-link-active' : ''}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className={`dock-menu-button ${menuOpen ? 'dock-menu-open' : ''}`}
          onClick={() => setMenuOpen((value) => !value)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? 'CLOSE' : 'MENU'}
          {menuOpen ? <FiX /> : <span className="dock-plus">+</span>}
        </button>
      </nav>
    </>
  );
}

/* HERO (pinned + scrubbed) */

function Hero() {
  const heroRef = useRef(null);

  useLayoutEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;

    /* intro */
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .from('.hero-eyebrow', { y: 20, opacity: 0, duration: 0.7 })
        .from(
          '.hero-title-line > span',
          { yPercent: 110, duration: 1, stagger: 0.12 },
          '-=0.35'
        )
        .from(
          '.hero-description, .hero-actions',
          { y: 20, opacity: 0, duration: 0.7, stagger: 0.12 },
          '-=0.45'
        )
        .from('.hero-scroll, .hero-location', { opacity: 0, duration: 0.6 }, '-=0.3');
    }, hero);

    /* scroll story */
    const mm = gsap.matchMedia(hero);

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const isMobile = window.innerWidth < 701;
      const video = hero.querySelector('.hero-video');

      gsap.set('.hero-media', { clipPath: 'inset(0% 0% 0% 0% round 0px)' });

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: '+=190%',
          scrub: 0.7,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true
        }
      });

      tl
        /* video shrinks into a rounded card, page turns to paper */
        .to(
          '.hero-media',
          {
            clipPath: isMobile
              ? 'inset(15% 4% 13% 4% round 22px)'
              : 'inset(15% 5% 11% 5% round 32px)'
          },
          0
        )
        .to(hero, { backgroundColor: '#f8f8f5' }, 0)
        .to('.hero-video', { scale: 1.2 }, 0)

        /* title splits apart and leaves */
        .to('.hero-title-line:nth-child(1)', { xPercent: -22, duration: 0.6 }, 0)
        .to('.hero-title-line:nth-child(2)', { xPercent: 16, duration: 0.6 }, 0)
        .to('.hero-title-line:nth-child(3)', { xPercent: -12, duration: 0.6 }, 0)
        .to('.hero-content', { opacity: 0, y: -70, duration: 0.45 }, 0.05)
        .to('.hero-scroll, .hero-location', { opacity: 0, duration: 0.2 }, 0)

        /* veil + statement appear inside the card */
        .to('.hero-veil', { opacity: 1, duration: 0.35 }, 0.4)
        .fromTo('.hero-statement', { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0.5)
        .from(
          '.hero-statement-line',
          { y: 60, opacity: 0, stagger: 0.09, duration: 0.3 },
          0.5
        )
        .to({}, { duration: 0.2 }, 1);

      /* optional: scroll controls the video frames */
      if (SCRUB_VIDEO && video) {
        video.pause();
        ScrollTrigger.create({
          trigger: hero,
          start: 'top top',
          end: '+=190%',
          onUpdate: (self) => {
            if (video.duration) video.currentTime = self.progress * video.duration;
          }
        });
      }
    });

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section className="hero" id="home" ref={heroRef}>
      <div className="hero-media">
        <video
          className="hero-video"
          src={heroVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={fallbackImage}
          aria-label="Cinematic video background"
        />
        <div className="hero-shade" />
        <div className="hero-veil" />
      </div>

      <div className="hero-content">
        <div className="hero-eyebrow">
          <span className="availability-indicator" />
          INDEPENDENT SOFTWARE DEVELOPER
        </div>

        <h1 className="hero-title">
          <span className="hero-title-line">
            <span>BUILDING</span>
          </span>
          <span className="hero-title-line hero-title-outline">
            <span>WHAT'S</span>
          </span>
          <span className="hero-title-line">
            <span>
              NEXT<span className="hero-dot">.</span>
            </span>
          </span>
        </h1>

        <div className="hero-bottom">
          <p className="hero-description">
            I'm Mkay. I design and build software systems, full-stack
            applications and digital products that turn complex ideas
            into useful experiences.
          </p>

          <div className="hero-actions">
            <a className="hero-button" href="#work">
              EXPLORE MY WORK <Arrow />
            </a>
            <a className="hero-text-link" href="#contact">
              LET'S CONNECT <Arrow />
            </a>
          </div>
        </div>
      </div>

      <div className="hero-statement" aria-hidden="true">
        <span className="hero-statement-label">WHAT I DO</span>
        <p>
          <span className="hero-statement-line">Backend depth.</span>
          <span className="hero-statement-line">Frontend craft.</span>
          <span className="hero-statement-line">
            One product<b>.</b>
          </span>
        </p>
      </div>

      <div className="hero-scroll">
        <span>SCROLL TO EXPLORE</span>
        <span className="hero-scroll-line" />
        <span>01 / 05</span>
      </div>

      <div className="hero-location">NAIROBI, KENYA · AVAILABLE WORLDWIDE</div>
    </section>
  );
}

/* MARQUEE (reacts to scroll speed + direction) */

function Marquee() {
  const wrapRef = useRef(null);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return undefined;

    const ctx = gsap.context(() => {
      const loop = gsap.to('.marquee-track', {
        xPercent: -50,
        duration: 34,
        ease: 'none',
        repeat: -1
      });

      if (prefersReducedMotion()) {
        loop.pause();
        return;
      }

      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 350, 5);
          loop.timeScale(self.direction * boost);
          gsap.to(loop, {
            timeScale: self.direction,
            duration: 0.9,
            ease: 'power2.out',
            overwrite: true
          });
        }
      });
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <div className="marquee" ref={wrapRef}>
      <div className="marquee-track">
        {[0, 1].map((group) => (
          <div className="marquee-group" key={group} aria-hidden={group === 1}>
            {marqueeWords.map((word) => (
              <span key={word}>
                {word}
                <b>✳</b>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* SECTION HEADING */

function SectionHeading({ number, eyebrow, title, description }) {
  return (
    <div className="section-heading reveal">
      <div className="section-heading-label">
        <span>{number}</span>
        <span className="section-heading-rule" />
        <span>{eyebrow}</span>
      </div>

      <div className="section-heading-content">
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
}

/* WORD-BY-WORD SCRUB TEXT */

function ScrubText({ text, as: Tag = 'span' }) {
  return (
    <Tag className="scrub-words">
      {text.split(' ').map((word, i) => (
        <span className="scrub-word" key={`${word}-${i}`}>
          {word}{' '}
        </span>
      ))}
    </Tag>
  );
}

/* PROJECTS */

function Projects() {
  return (
    <section className="section work-section" id="work">
      <SectionHeading
        number="01"
        eyebrow="SELECTED WORK"
        title={
          <>
            Ideas into
            <br />
            <em>digital reality.</em>
          </>
        }
        description="Different problems, one consistent approach: understand the need, then build with intention."
      />

      <div className="projects-grid">
        {projects.map((project, index) => {
          const stack = Array.isArray(project.stack) ? project.stack : [];
          const projectName = project.name || 'Untitled project';
          const destination = project.demo || project.github || '#contact';

          return (
            <article className="project-card" key={project.id || projectName}>
              <a
                className="project-image"
                href={destination}
                target={destination.startsWith('#') ? undefined : '_blank'}
                rel="noreferrer"
                aria-label={`View ${projectName}`}
              >
                <img
                  className="parallax"
                  src={projectImages[projectName] || fallbackImage}
                  alt={`${projectName} preview`}
                  loading="lazy"
                />

                <span className="project-image-number">0{index + 1}</span>
                <span className="project-image-action">
                  VIEW PROJECT <Arrow />
                </span>
              </a>

              <div className="project-info reveal">
                <div className="project-title-row">
                  <div>
                    <span className="project-category">
                      {project.tagline || 'SOFTWARE PROJECT'}
                    </span>
                    <h3>
                      {projectName}
                      <span>.</span>
                    </h3>
                  </div>
                  <span className="project-count">
                    0{index + 1} / 0{projects.length}
                  </span>
                </div>

                <p className="project-description">
                  {project.description ||
                    'A software project focused on practical problem solving.'}
                </p>

                <div className="project-footer">
                  <div className="project-tags">
                    {stack.slice(0, 4).map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <div className="project-links">
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noreferrer">
                        CODE <Arrow />
                      </a>
                    )}
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noreferrer">
                        LIVE <Arrow />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <a
        className="all-work-link reveal"
        href="https://github.com/codewithmkay"
        target="_blank"
        rel="noreferrer"
      >
        <span>MORE EXPERIMENTS & CODE</span>
        <span>
          EXPLORE GITHUB <Arrow />
        </span>
      </a>
    </section>
  );
}

/* ABOUT */

function About() {
  return (
    <section className="about-section" id="about">
      <div className="section about-inner">
        <SectionHeading
          number="02"
          eyebrow="A LITTLE ABOUT ME"
          title={
            <>
              Curiosity is the
              <br />
              <em>starting point.</em>
            </>
          }
        />

        <div className="about-grid">
          <div className="about-image">
            <img
              className="parallax"
              src={image('photo-1516321318423-f06f85e504b3')}
              alt="A creative software development workspace"
              loading="lazy"
            />
            <span>THINK CLEARLY. BUILD INTENTIONALLY.</span>
          </div>

          <div className="about-copy">
            <h3>
              <ScrubText text={aboutStatement} />
            </h3>

            <p className="reveal">
              My work sits between backend engineering and full-stack
              product development. I enjoy designing clean APIs,
              thoughtful data models and dependable application logic.
            </p>

            <p className="reveal">
              I care about the problem behind the code, the decisions
              that shape a solution and the experience of the people
              who eventually use it.
            </p>

            <a
              className="text-link reveal"
              href="/mkay-kabogo-cv.pdf"
              target="_blank"
              rel="noreferrer"
            >
              VIEW MY RÉSUMÉ <Arrow />
            </a>

            <div className="about-signoff reveal">
              MKAY <span>— SOFTWARE DEVELOPER</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* EXPERTISE */

function Expertise() {
  return (
    <section className="section expertise-section" id="expertise">
      <SectionHeading
        number="03"
        eyebrow="WHAT I WORK WITH"
        title={
          <>
            A practical
            <br />
            <em>technical foundation.</em>
          </>
        }
        description="The tools matter. Understanding the problem and choosing the right approach matters even more."
      />

      <div className="expertise-list">
        {skills.map((skill) => (
          <article className="expertise-row reveal" key={skill.number}>
            <span className="expertise-number">{skill.number}</span>
            <h3>{skill.title}</h3>
            <p>{skill.description}</p>
            <span className="expertise-arrow">↗</span>
          </article>
        ))}
      </div>
    </section>
  );
}

/* EXPERIENCE */

function Experience() {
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

function Contact() {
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

function Footer() {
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

/* PAGE */

export default function Home() {
  const pageRef = useRef(null);
  const [active, setActive] = useState('home');

  /* active section tracking */
  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActive(visible.target.id);
      },
      {
        rootMargin: '-25% 0px -60% 0px',
        threshold: [0, 0.1, 0.25, 0.5]
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  /* refresh trigger positions once images/video have loaded */
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    return () => window.removeEventListener('load', refresh);
  }, []);

  /* page-wide scroll animations */
  useLayoutEffect(() => {
    const page = pageRef.current;
    if (!page) return undefined;

    const ctx = gsap.context(() => {
      /* progress bar always runs */
      gsap.to('.scroll-progress-fill', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: 0.25 }
      });

      if (prefersReducedMotion()) return;

      /* generic reveals */
      gsap.utils.toArray('.reveal').forEach((element) => {
        gsap.from(element, {
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true }
        });
      });

      /* image mask reveals */
      gsap.utils.toArray('.project-image, .about-image').forEach((element) => {
        gsap.fromTo(
          element,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.25,
            ease: 'power4.out',
            scrollTrigger: { trigger: element, start: 'top 88%', once: true }
          }
        );
      });

      /* image parallax */
      gsap.utils.toArray('.parallax').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -7 },
          {
            yPercent: 7,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true
            }
          }
        );
      });

      /* words light up as you scroll */
      gsap.utils.toArray('.scrub-words').forEach((el) => {
        gsap.fromTo(
          el.querySelectorAll('.scrub-word'),
          { opacity: 0.15 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 82%',
              end: 'bottom 48%',
              scrub: true
            }
          }
        );
      });

      /* section headings: slight horizontal drift */
      gsap.utils.toArray('.section-heading-rule').forEach((rule) => {
        gsap.fromTo(
          rule,
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: 'left center',
            ease: 'none',
            scrollTrigger: {
              trigger: rule,
              start: 'top 90%',
              end: 'top 55%',
              scrub: true
            }
          }
        );
      });

      /* contact title rises line by line */
      gsap.from('.contact-title-line > span', {
        yPercent: 115,
        duration: 1.2,
        stagger: 0.13,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.contact-title', start: 'top 85%', once: true }
      });
    }, page);

    return () => ctx.revert();
  }, []);

  return (
    <div className="portfolio" ref={pageRef}>
      <TopBar />

      <main>
        <Hero />
        <Marquee />
        <Projects />
        <About />
        <Expertise />
        <Experience />
        <Contact />
      </main>

      <Footer />
      <BottomNavigation active={active} />

      <div className="scroll-progress" aria-hidden="true">
        <span className="scroll-progress-fill" />
      </div>
    </div>
  );
}