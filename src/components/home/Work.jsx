import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import projects from '../../data/projects';
import { Arrow, fallbackImage, image, prefersReducedMotion } from './shared';
import '../../styles/work.css';

gsap.registerPlugin(ScrollTrigger);

const projectImages = {
  Wigs4U: image('photo-1529139574466-a303027c1d8b', 1800),
  'One Percent': image('photo-1558655146-d09347e92766', 1800),
  'Dzein Rentals': image('photo-1503376780353-7e6692767b70', 1800),
  'Sip Sync': image('photo-1514362545857-3bc16c4c7d1b', 1800)
};

const skills = [
  {
    title: 'Backend',
    description:
      'APIs, authentication and application architecture built to stay dependable as a product grows.',
    tags: ['Python', 'Django', 'FastAPI', 'REST']
  },
  {
    title: 'Frontend',
    description:
      'Responsive, interactive interfaces with careful motion and a strong eye for detail.',
    tags: ['React', 'JavaScript', 'Vite', 'GSAP']
  },
  {
    title: 'Data',
    description:
      'Thoughtful data models and database design that make new features easy to build.',
    tags: ['PostgreSQL', 'SQLite', 'SQLAlchemy']
  },
  {
    title: 'Delivery',
    description:
      'Version control, containers and deployment habits that turn code into something people can use.',
    tags: ['Git', 'GitHub', 'Docker', 'Linux']
  }
];

const principles = [
  {
    title: 'Start with the problem.',
    text: 'Before any code, I want to know who it is for and what a good result looks like.'
  },
  {
    title: 'Keep it simple.',
    text: 'Clear APIs, honest data models and fewer moving parts. Simple things break less.'
  },
  {
    title: 'Ship, then sharpen.',
    text: 'Get a working version into real hands, then improve it with real feedback.'
  }
];

const aboutStatement =
  'I like understanding how things work, then building something that makes them work better.';

/* masked line that can rise into view */
function Line({ children, className = '' }) {
  return (
    <span className={`ln ${className}`}>
      <span className="ln-in">{children}</span>
    </span>
  );
}

/* ====================== PROJECTS ====================== */

function Projects() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const mm = gsap.matchMedia(root);

    mm.add(
      {
        desktop: '(min-width: 901px)',
        motion: '(prefers-reduced-motion: no-preference)',
        fine: '(hover: hover) and (pointer: fine)'
      },
      (context) => {
        const { desktop, motion, fine } = context.conditions;
        if (!motion) return undefined;

        const cleanups = [];

        /* heading */
        gsap
          .timeline({
            scrollTrigger: { trigger: '.pj-head', start: 'top 80%', once: true }
          })
          .from('.pj-head .wk-kicker', { y: 18, opacity: 0, duration: 0.7, ease: 'power3.out' }, 0)
          .from(
            '.pj-head .ln-in',
            { yPercent: 115, duration: 1.2, stagger: 0.12, ease: 'power4.out' },
            0.1
          )
          .from('.pj-intro', { y: 22, opacity: 0, duration: 0.8, ease: 'power3.out' }, 0.5);

        const panels = gsap.utils.toArray(root.querySelectorAll('.pj-panel'));

        if (desktop) {
          /* ---------- pinned horizontal gallery ---------- */
          const track = root.querySelector('.pj-track');
          const pin = root.querySelector('.pj-pin');
          const fill = root.querySelector('.pj-progress-fill');
          const names = gsap.utils.toArray(root.querySelectorAll('.pj-progress-name'));
          const getDistance = () => Math.max(track.offsetWidth - window.innerWidth, 0);
          let lastActive = -1;

          const slide = gsap.to(track, {
            x: () => -getDistance(),
            ease: 'none',
            scrollTrigger: {
              trigger: pin,
              start: 'top top',
              end: () => `+=${getDistance()}`,
              pin: true,
              scrub: 0.8,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                fill.style.transform = `scaleX(${self.progress})`;
                const idx = Math.min(
                  names.length - 1,
                  Math.round(self.progress * names.length)
                );
                if (idx !== lastActive) {
                  names.forEach((n, i) => n.classList.toggle('is-active', i === idx));
                  lastActive = idx;
                }
              }
            }
          });

          panels.forEach((panel) => {
            const frame = panel.querySelector('.pj-frame');
            const img = panel.querySelector('.pj-img');
            if (!frame || !img) return;

            /* image drifts against the scroll direction */
            gsap.fromTo(
              img,
              { xPercent: -10 },
              {
                xPercent: 10,
                ease: 'none',
                scrollTrigger: {
                  trigger: panel,
                  containerAnimation: slide,
                  start: 'left right',
                  end: 'right left',
                  scrub: true
                }
              }
            );

            /* frame wipes open */
            gsap.fromTo(
              frame,
              { clipPath: 'inset(0% 100% 0% 0% round 28px)' },
              {
                clipPath: 'inset(0% 0% 0% 0% round 28px)',
                duration: 1.4,
                ease: 'power4.inOut',
                scrollTrigger: {
                  trigger: panel,
                  containerAnimation: slide,
                  start: 'left 88%',
                  toggleActions: 'play none none none'
                }
              }
            );

            /* text rises */
            gsap
              .timeline({
                scrollTrigger: {
                  trigger: panel,
                  containerAnimation: slide,
                  start: 'left 70%',
                  toggleActions: 'play none none none'
                }
              })
              .from(panel.querySelectorAll('.ln-in'), {
                yPercent: 115,
                duration: 1.1,
                ease: 'power4.out'
              })
              .from(
                panel.querySelectorAll('.pj-fade'),
                { y: 24, opacity: 0, stagger: 0.08, duration: 0.8, ease: 'power3.out' },
                0.25
              );
          });

          /* closing circle */
          gsap.from('.pj-end-circle', {
            scale: 0.4,
            opacity: 0,
            rotation: -30,
            duration: 1.1,
            ease: 'back.out(1.6)',
            scrollTrigger: {
              trigger: '.pj-end',
              containerAnimation: slide,
              start: 'left 80%',
              toggleActions: 'play none none none'
            }
          });

          /* cursor bubble */
          if (fine) {
            const cursor = root.querySelector('.pj-cursor');
            gsap.set(cursor, { xPercent: -50, yPercent: -50, scale: 0, opacity: 0 });
            const xTo = gsap.quickTo(cursor, 'x', { duration: 0.45, ease: 'power3' });
            const yTo = gsap.quickTo(cursor, 'y', { duration: 0.45, ease: 'power3' });

            root.querySelectorAll('.pj-frame').forEach((frame) => {
              const move = (e) => {
                xTo(e.clientX);
                yTo(e.clientY);
              };
              const enter = (e) => {
                gsap.set(cursor, { x: e.clientX, y: e.clientY });
                gsap.to(cursor, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.8)' });
              };
              const leave = () =>
                gsap.to(cursor, { scale: 0, opacity: 0, duration: 0.3, ease: 'power2.in' });

              frame.addEventListener('mousemove', move);
              frame.addEventListener('mouseenter', enter);
              frame.addEventListener('mouseleave', leave);
              cleanups.push(() => {
                frame.removeEventListener('mousemove', move);
                frame.removeEventListener('mouseenter', enter);
                frame.removeEventListener('mouseleave', leave);
              });
            });
          }
        } else {
          /* ---------- mobile / tablet: vertical stack ---------- */
          panels.forEach((panel) => {
            const frame = panel.querySelector('.pj-frame');
            const img = panel.querySelector('.pj-img');
            if (!frame || !img) return;

            gsap.fromTo(
              frame,
              { clipPath: 'inset(100% 0% 0% 0% round 22px)' },
              {
                clipPath: 'inset(0% 0% 0% 0% round 22px)',
                duration: 1.3,
                ease: 'power4.inOut',
                scrollTrigger: { trigger: panel, start: 'top 82%', once: true }
              }
            );

            gsap.fromTo(
              img,
              { yPercent: -7 },
              {
                yPercent: 7,
                ease: 'none',
                scrollTrigger: {
                  trigger: frame,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: true
                }
              }
            );

            gsap
              .timeline({
                scrollTrigger: { trigger: panel.querySelector('.pj-info'), start: 'top 85%', once: true }
              })
              .from(panel.querySelectorAll('.ln-in'), {
                yPercent: 115,
                duration: 1,
                ease: 'power4.out'
              })
              .from(
                panel.querySelectorAll('.pj-fade'),
                { y: 22, opacity: 0, stagger: 0.08, duration: 0.8, ease: 'power3.out' },
                0.2
              );
          });
        }

        return () => cleanups.forEach((fn) => fn());
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section className="pj" id="work" ref={rootRef}>
      <div className="section pj-head">
        <p className="wk-kicker">
          <i /> Recent work
        </p>

        <h2 className="wk-heading">
          <Line>Things I've</Line>
          <Line className="is-serif">actually built.</Line>
        </h2>

        <p className="pj-intro">
          Different problems, same approach: understand what's needed first,
          then build it properly.
        </p>
      </div>

      <div className="pj-pin">
        <div className="pj-progress" aria-hidden="true">
          <div className="pj-progress-names">
            {projects.map((project, i) => (
              <span
                className={`pj-progress-name ${i === 0 ? 'is-active' : ''}`}
                key={project.id || project.name || i}
              >
                {project.name}
              </span>
            ))}
          </div>
          <span className="pj-progress-bar">
            <span className="pj-progress-fill" />
          </span>
        </div>

        <div className="pj-viewport">
          <div className="pj-track">
            {projects.map((project, index) => {
              const stack = Array.isArray(project.stack) ? project.stack : [];
              const projectName = project.name || 'Untitled project';
              const destination = project.demo || project.github || '#contact';
              const external = !destination.startsWith('#');

              return (
                <article
                  className={`pj-panel ${index % 2 ? 'is-low' : ''}`}
                  key={project.id || projectName}
                >
                  <a
                    className="pj-frame"
                    href={destination}
                    target={external ? '_blank' : undefined}
                    rel="noreferrer"
                    aria-label={`View ${projectName}`}
                  >
                    <img
                      className="pj-img"
                      src={projectImages[projectName] || fallbackImage}
                      alt={`${projectName} preview`}
                      loading="lazy"
                    />
                    <span className="pj-frame-shade" />
                  </a>

                  <div className="pj-info">
                    <p className="pj-tagline pj-fade">
                      {project.tagline || 'Software project'}
                    </p>

                    <h3 className="pj-title">
                      <Line>
                        {projectName}
                        <b>.</b>
                      </Line>
                    </h3>

                    <p className="pj-desc pj-fade">
                      {project.description ||
                        'A software project focused on practical problem solving.'}
                    </p>

                    <div className="pj-tags pj-fade">
                      {stack.slice(0, 5).map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>

                    <div className="pj-links pj-fade">
                      {project.demo && (
                        <a className="pj-btn" href={project.demo} target="_blank" rel="noreferrer">
                          Visit site <Arrow />
                        </a>
                      )}
                      {project.github && (
                        <a
                          className="pj-btn is-ghost"
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Source code <Arrow />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}

            <a
              className="pj-end"
              href="https://github.com/codewithmkay"
              target="_blank"
              rel="noreferrer"
            >
              <span className="pj-end-circle">
                <span>
                  More on
                  <br />
                  GitHub
                </span>
                <Arrow />
              </span>
            </a>
          </div>
        </div>
      </div>

      <div className="pj-cursor" aria-hidden="true">
        Open
      </div>
    </section>
  );
}

/* ====================== ABOUT ====================== */

function About() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      /* heading */
      gsap
        .timeline({
          scrollTrigger: { trigger: '.ab-head', start: 'top 82%', once: true }
        })
        .from('.ab-head .wk-kicker', { y: 18, opacity: 0, duration: 0.7, ease: 'power3.out' }, 0)
        .from(
          '.ab-head .ln-in',
          { yPercent: 115, duration: 1.2, stagger: 0.12, ease: 'power4.out' },
          0.1
        );

      /* photos */
      gsap.utils.toArray('.ab-photo').forEach((el, i) => {
        const trigger = { trigger: '.ab-photos', start: 'top 80%', once: true };

        gsap.fromTo(
          el,
          { clipPath: 'inset(100% 0% 0% 0% round 26px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 26px)',
            duration: 1.5,
            delay: i * 0.2,
            ease: 'power4.inOut',
            scrollTrigger: trigger
          }
        );
        gsap.fromTo(
          el.querySelector('img'),
          { scale: 1.4 },
          {
            scale: 1,
            duration: 1.9,
            delay: i * 0.2,
            ease: 'power3.out',
            scrollTrigger: trigger
          }
        );
      });

      gsap.fromTo(
        '.ab-photo-a img',
        { yPercent: -9 },
        {
          yPercent: 9,
          ease: 'none',
          scrollTrigger: { trigger: '.ab-photos', start: 'top bottom', end: 'bottom top', scrub: true }
        }
      );
      gsap.fromTo(
        '.ab-photo-b',
        { y: 90 },
        {
          y: -80,
          ease: 'none',
          scrollTrigger: { trigger: '.ab-photos', start: 'top bottom', end: 'bottom top', scrub: 0.8 }
        }
      );

      /* statement lights up word by word */
      gsap.fromTo(
        '.ab-word',
        { opacity: 0.15 },
        {
          opacity: 1,
          stagger: 0.12,
          ease: 'none',
          scrollTrigger: { trigger: '.ab-statement', start: 'top 82%', end: 'bottom 50%', scrub: true }
        }
      );

      gsap.from('.ab-copy .ab-fade', {
        y: 28,
        opacity: 0,
        stagger: 0.12,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.ab-copy > p', start: 'top 88%', once: true }
      });

      /* image band grows from a card to full bleed */
      gsap
        .timeline({
          scrollTrigger: { trigger: '.ab-band', start: 'top 92%', end: 'top 8%', scrub: 0.8 }
        })
        .fromTo(
          '.ab-band-frame',
          { clipPath: 'inset(24% 16% 24% 16% round 34px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', duration: 0.6 },
          0
        )
        .fromTo('.ab-band-img', { scale: 1.45 }, { scale: 1, ease: 'none', duration: 0.6 }, 0)
        .from(
          '.ab-band-cap .ln-in',
          { yPercent: 115, stagger: 0.1, duration: 0.3, ease: 'power3.out' },
          0.5
        );

      /* principles */
      gsap.utils.toArray('.ab-principle').forEach((el) => {
        gsap
          .timeline({
            scrollTrigger: { trigger: el, start: 'top 88%', once: true }
          })
          .fromTo(
            el.querySelector('.ab-principle-line'),
            { scaleX: 0 },
            { scaleX: 1, duration: 1.2, ease: 'power4.inOut' },
            0
          )
          .from(
            el.querySelectorAll('.ab-principle-fade'),
            { y: 24, opacity: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out' },
            0.2
          );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="ab" id="about" ref={rootRef}>
      <div className="section ab-top">
        <div className="ab-head">
          <p className="wk-kicker">
            <i /> About me
          </p>

          <h2 className="wk-heading">
            <Line>Hi, I'm Mkay.</Line>
            <Line className="is-serif">Curious first, builder always.</Line>
          </h2>
        </div>

        <div className="ab-grid">
          <div className="ab-copy">
            <h3 className="ab-statement">
              {aboutStatement.split(' ').map((word, i) => (
                <span className="ab-word" key={`${word}-${i}`}>
                  {word}{' '}
                </span>
              ))}
            </h3>

            <p className="ab-fade">
              My work sits between backend engineering and full-stack product
              development. I enjoy designing clean APIs, thoughtful data models
              and dependable application logic.
            </p>

            <p className="ab-fade">
              I care about the problem behind the code, the decisions that shape
              a solution, and the people who end up using it.
            </p>

            <a
              className="wk-textlink ab-fade"
              href="/mkay-kabogo-cv.pdf"
              target="_blank"
              rel="noreferrer"
            >
              View my résumé <Arrow />
            </a>

            <p className="ab-signoff ab-fade">
              <em>Mkay</em> · Software developer, Nairobi
            </p>
          </div>

          <div className="ab-photos">
            <div className="ab-photo ab-photo-a">
              <img
                src={image('photo-1516321318423-f06f85e504b3', 1600)}
                alt="A creative software development workspace"
                loading="lazy"
              />
            </div>
            <div className="ab-photo ab-photo-b">
              <img
                src={image('photo-1498050108023-c5249f4df085', 1000)}
                alt="Code on a laptop screen"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="ab-band">
        <div className="ab-band-frame">
          <img
            className="ab-band-img"
            src={image('photo-1517694712202-14dd9538aa97', 2200)}
            alt="Laptop with code on screen"
            loading="lazy"
          />
          <span className="ab-band-shade" />
          <p className="ab-band-cap">
            <Line>Think clearly.</Line>
            <Line className="is-serif">Build intentionally.</Line>
          </p>
        </div>
      </div>

      <div className="section ab-principles">
        <h3 className="ab-principles-title">How I work</h3>

        <div className="ab-principles-list">
          {principles.map((item) => (
            <article className="ab-principle" key={item.title}>
              <span className="ab-principle-line" />
              <h4 className="ab-principle-fade">
                <i /> {item.title}
              </h4>
              <p className="ab-principle-fade">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ====================== EXPERTISE ====================== */

function Expertise() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: { trigger: '.ex-head', start: 'top 82%', once: true }
        })
        .from('.ex-head .wk-kicker', { y: 18, opacity: 0, duration: 0.7, ease: 'power3.out' }, 0)
        .from(
          '.ex-head .ln-in',
          { yPercent: 115, duration: 1.2, stagger: 0.12, ease: 'power4.out' },
          0.1
        )
        .from('.ex-intro', { y: 22, opacity: 0, duration: 0.8, ease: 'power3.out' }, 0.5);

      gsap.utils.toArray('.ex-row').forEach((row) => {
        /* rule draws in */
        gsap.fromTo(
          row.querySelector('.ex-line'),
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.3,
            ease: 'power4.inOut',
            scrollTrigger: { trigger: row, start: 'top 90%', once: true }
          }
        );

        /* name slides in as you scroll */
        gsap.fromTo(
          row.querySelector('.ex-title'),
          { x: () => window.innerWidth * 0.07 },
          {
            x: 0,
            ease: 'none',
            scrollTrigger: { trigger: row, start: 'top 98%', end: 'top 55%', scrub: true }
          }
        );

        /* body text */
        gsap.from(row.querySelectorAll('.ex-fade'), {
          y: 24,
          opacity: 0,
          stagger: 0.1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: row, start: 'top 82%', once: true }
        });

        /* lights up while crossing the middle of the screen */
        ScrollTrigger.create({
          trigger: row,
          start: 'top 62%',
          end: 'bottom 38%',
          toggleClass: { targets: row, className: 'is-lit' }
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="ex" id="expertise" ref={rootRef}>
      <div className="section ex-inner">
        <div className="ex-head">
          <p className="wk-kicker">
            <i /> The toolbox
          </p>

          <h2 className="wk-heading">
            <Line>What I</Line>
            <Line className="is-serif">reach for.</Line>
          </h2>

          <p className="ex-intro">
            The tools matter. Understanding the problem and picking the right
            approach matters even more.
          </p>
        </div>

        <div className="ex-list">
          {skills.map((skill) => (
            <article className="ex-row" key={skill.title}>
              <span className="ex-line" />

              <h3 className="ex-title">{skill.title}</h3>

              <div className="ex-body">
                <p className="ex-fade">{skill.description}</p>
                <div className="ex-tags ex-fade">
                  {skill.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>

              <span className="ex-arrow">↗</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Work() {
  return (
    <>
          <About />

      <Projects />
      <Expertise />
    </>
  );
}