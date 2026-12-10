
import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import projects from '../../data/projects';
import {
  Arrow,
  fallbackImage,
  image,
  prefersReducedMotion
} from './shared';

import '../../styles/work.css';

gsap.registerPlugin(ScrollTrigger);

const projectImages = {
  Wigs4U: image('photo-1529139574466-a303027c1d8b', 1600),
  'One Percent': image('photo-1558655146-d09347e92766', 1600),
  'Dzein Rentals': image('photo-1503376780353-7e6692767b70', 1600),
  'Sip Sync': image('photo-1514362545857-3bc16c4c7d1b', 1600),
  RouteMind: image('photo-1486406146926-c627a92ad1ab', 1600),
  Mirai: image('photo-1498050108023-c5249f4df085', 1600)
};

const skills = [
  {
    number: '01',
    title: 'Backend',
    description: 'Building the logic, APIs and infrastructure behind reliable digital products.',
    tags: ['Python', 'Django', 'FastAPI', 'REST APIs']
  },
  {
    number: '02',
    title: 'Frontend',
    description: 'Turning complex ideas into intuitive, responsive digital experiences.',
    tags: ['React', 'JavaScript', 'Vite', 'GSAP']
  },
  {
    number: '03',
    title: 'Databases',
    description: 'Designing structured data systems that keep applications organised and scalable.',
    tags: ['PostgreSQL', 'SQLite', 'SQLAlchemy']
  },
  {
    number: '04',
    title: 'Deployment',
    description: 'Taking applications from development to production with dependable workflows.',
    tags: ['Git', 'GitHub', 'Docker', 'Linux']
  }
];

function Line({ children, className = '' }) {
  return (
    <span className={`wk-line ${className}`}>
      <span>{children}</span>
    </span>
  );
}

/* ================= ABOUT ================= */

function About() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const intro = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 75%',
          once: true
        }
      });

      intro
        .from('.ab-kicker', {
          y: 15,
          opacity: 0,
          duration: 0.6,
          ease: 'power3.out'
        })
        .from('.ab-title span', {
          yPercent: 110,
          duration: 1,
          stagger: 0.12,
          ease: 'power4.out'
        }, '-=0.3')
        .from('.ab-content > *', {
          y: 22,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out'
        }, '-=0.45')
        .from('.ab-visual', {
          clipPath: 'inset(12% 12% 12% 12% round 24px)',
          opacity: 0,
          duration: 1.2,
          ease: 'power4.out'
        }, '-=0.8');

      gsap.from('.ab-stat', {
        y: 18,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.ab-stats',
          start: 'top 90%',
          once: true
        }
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="ab" id="about" ref={rootRef}>
      <div className="ab-inner">

        <div className="ab-main">
          <div className="ab-content">
            <p className="wk-kicker ab-kicker">
              <i /> A little about me
            </p>

            <h2 className="ab-title">
              <Line>Curious by nature.</Line>
              <Line className="is-serif">Builder by choice.</Line>
            </h2>

            <p className="ab-lead">
              I'm Mkay, a software developer who enjoys turning
              interesting problems into useful digital products.
            </p>

            <p className="ab-description">
              My focus is backend engineering and full-stack development.
              I work across application architecture, APIs, databases
              and interactive interfaces, with an emphasis on building
              things that are simple, dependable and genuinely useful.
            </p>

            <div className="ab-actions">
              <a
                className="wk-link"
                href="/mkay-kabogo-cv.pdf"
                target="_blank"
                rel="noreferrer"
              >
                View my résumé <Arrow />
              </a>

              <span className="ab-location">
                <span /> Nairobi, Kenya
              </span>
            </div>
          </div>

          <div className="ab-visual">
            <img
              src={image('photo-1498050108023-c5249f4df085', 1200)}
              alt="Software development workspace"
              loading="lazy"
            />
            <div className="ab-image-caption">
              <span>01 / 01</span>
              <span>Ideas into digital reality.</span>
            </div>
          </div>
        </div>

        <div className="ab-stats">
          <div className="ab-stat">
            <span className="ab-stat-number">01</span>
            <span className="ab-stat-label">Think clearly</span>
          </div>

          <div className="ab-stat">
            <span className="ab-stat-number">02</span>
            <span className="ab-stat-label">Build intentionally</span>
          </div>

          <div className="ab-stat">
            <span className="ab-stat-number">03</span>
            <span className="ab-stat-label">Keep improving</span>
          </div>
        </div>

      </div>
    </section>
  );
}

/* ================= PROJECTS ================= */

function Projects() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia(root);

    mm.add(
      {
        desktop: '(min-width: 901px)',
        motion: '(prefers-reduced-motion: no-preference)',
        fine: '(hover: hover) and (pointer: fine)'
      },
      ({ conditions }) => {
        const { desktop, motion, fine } = conditions;

        if (!motion) return;

        const ctx = gsap.context(() => {
          gsap.timeline({
            scrollTrigger: {
              trigger: '.pj-head',
              start: 'top 82%',
              once: true
            }
          })
            .from('.pj-head .wk-kicker', {
              y: 16,
              opacity: 0,
              duration: 0.6
            })
            .from('.pj-head .wk-line > span', {
              yPercent: 110,
              duration: 1,
              stagger: 0.12,
              ease: 'power4.out'
            }, '-=0.3')
            .from('.pj-intro', {
              y: 20,
              opacity: 0,
              duration: 0.7
            }, '-=0.5');

          const panels = gsap.utils.toArray('.pj-panel');

          if (desktop) {
            const track = root.querySelector('.pj-track');
            const pin = root.querySelector('.pj-pin');
            const fill = root.querySelector('.pj-progress-fill');
            const names = gsap.utils.toArray('.pj-progress-name');

            const distance = () =>
              Math.max(track.scrollWidth - window.innerWidth, 0);

            let active = -1;

            const slide = gsap.to(track, {
              x: () => -distance(),
              ease: 'none',
              scrollTrigger: {
                trigger: pin,
                start: 'top top',
                end: () => `+=${distance()}`,
                pin: true,
                scrub: 0.8,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onUpdate(self) {
                  fill.style.transform = `scaleX(${self.progress})`;

                  const index = Math.min(
                    names.length - 1,
                    Math.floor(self.progress * names.length)
                  );

                  if (index !== active) {
                    names.forEach((name, i) =>
                      name.classList.toggle('is-active', i === index)
                    );
                    active = index;
                  }
                }
              }
            });

            panels.forEach((panel) => {
              const frame = panel.querySelector('.pj-frame');
              const img = panel.querySelector('.pj-img');

              gsap.fromTo(
                frame,
                { clipPath: 'inset(0 100% 0 0 round 22px)' },
                {
                  clipPath: 'inset(0 0 0 0 round 22px)',
                  duration: 1.2,
                  ease: 'power4.inOut',
                  scrollTrigger: {
                    trigger: panel,
                    containerAnimation: slide,
                    start: 'left 85%',
                    toggleActions: 'play none none none'
                  }
                }
              );

              gsap.fromTo(
                img,
                { xPercent: -5 },
                {
                  xPercent: 5,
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

              gsap.from(panel.querySelectorAll('.pj-reveal'), {
                y: 24,
                opacity: 0,
                stagger: 0.09,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: panel,
                  containerAnimation: slide,
                  start: 'left 70%',
                  toggleActions: 'play none none none'
                }
              });
            });

            gsap.from('.pj-end-circle', {
              scale: 0.6,
              opacity: 0,
              rotation: -15,
              duration: 1,
              ease: 'back.out(1.5)',
              scrollTrigger: {
                trigger: '.pj-end',
                containerAnimation: slide,
                start: 'left 85%'
              }
            });

            if (fine) {
              const cursor = root.querySelector('.pj-cursor');

              gsap.set(cursor, {
                xPercent: -50,
                yPercent: -50,
                scale: 0,
                opacity: 0
              });

              const moveX = gsap.quickTo(cursor, 'x', {
                duration: 0.4,
                ease: 'power3'
              });

              const moveY = gsap.quickTo(cursor, 'y', {
                duration: 0.4,
                ease: 'power3'
              });

              root.querySelectorAll('.pj-frame').forEach((frame) => {
                const move = (e) => {
                  moveX(e.clientX);
                  moveY(e.clientY);
                };

                const enter = (e) => {
                  gsap.set(cursor, {
                    x: e.clientX,
                    y: e.clientY
                  });
                  gsap.to(cursor, {
                    scale: 1,
                    opacity: 1,
                    duration: 0.3,
                    ease: 'back.out(1.7)'
                  });
                };

                const leave = () =>
                  gsap.to(cursor, {
                    scale: 0,
                    opacity: 0,
                    duration: 0.25
                  });

                frame.addEventListener('mousemove', move);
                frame.addEventListener('mouseenter', enter);
                frame.addEventListener('mouseleave', leave);

                ctx.add(() => {
                  frame.removeEventListener('mousemove', move);
                  frame.removeEventListener('mouseenter', enter);
                  frame.removeEventListener('mouseleave', leave);
                });
              });
            }
          } else {
            panels.forEach((panel) => {
              const frame = panel.querySelector('.pj-frame');
              const img = panel.querySelector('.pj-img');

              gsap.from(frame, {
                y: 35,
                opacity: 0,
                duration: 0.9,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: panel,
                  start: 'top 85%',
                  once: true
                }
              });

              gsap.from(img, {
                scale: 1.12,
                duration: 1.2,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: frame,
                  start: 'top 85%',
                  once: true
                }
              });

              gsap.from(panel.querySelectorAll('.pj-reveal'), {
                y: 20,
                opacity: 0,
                stagger: 0.08,
                duration: 0.7,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: panel.querySelector('.pj-info'),
                  start: 'top 88%',
                  once: true
                }
              });
            });
          }
        }, root);

        return () => ctx.revert();
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section className="pj" id="work" ref={rootRef}>
      <div className="section pj-head">
        <p className="wk-kicker">
          <i /> Selected projects
        </p>

        <h2 className="wk-heading">
          <Line>Made with</Line>
          <Line className="is-serif">purpose.</Line>
        </h2>

        <p className="pj-intro">
          A selection of products, platforms and experiments
          built around solving real problems.
        </p>
      </div>

      <div className="pj-pin">
        <div className="pj-progress">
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

          <div className="pj-progress-bar">
            <span className="pj-progress-fill" />
          </div>
        </div>

        <div className="pj-viewport">
          <div className="pj-track">
            {projects.map((project, index) => {
              const name = project.name || 'Project';
              const stack = Array.isArray(project.stack)
                ? project.stack
                : [];

              const destination = project.demo || project.github || '#contact';
              const external = destination.startsWith('http');

              return (
                <article className="pj-panel" key={project.id || name}>
                  <a
                    className="pj-frame"
                    href={destination}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noreferrer' : undefined}
                    aria-label={`Explore ${name}`}
                  >
                    <img
                      className="pj-img"
                      src={projectImages[name] || fallbackImage}
                      alt={`${name} project`}
                      loading="lazy"
                    />
                    <span className="pj-frame-shade" />
                    <span className="pj-image-index">
                      {String(index + 1).padStart(2, '0')} /{' '}
                      {String(projects.length).padStart(2, '0')}
                    </span>
                  </a>

                  <div className="pj-info">
                    <p className="pj-tagline pj-reveal">
                      {project.tagline || 'Digital product'}
                    </p>

                    <h3 className="pj-title">
                      <Line>{name}<b>.</b></Line>
                    </h3>

                    <p className="pj-desc pj-reveal">
                      {project.description ||
                        'A digital solution designed around a practical problem.'}
                    </p>

                    <div className="pj-tags pj-reveal">
                      {stack.slice(0, 5).map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>

                    <div className="pj-links pj-reveal">
                      {project.demo && (
                        <a
                          className="pj-btn"
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Live project <Arrow />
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
                <span>More on<br />GitHub</span>
                <Arrow />
              </span>
            </a>
          </div>
        </div>
      </div>

      <div className="pj-cursor" aria-hidden="true">
        Explore <Arrow />
      </div>
    </section>
  );
}

/* ================= EXPERTISE ================= */

function Expertise() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from('.ex-head > *', {
        y: 25,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.ex-head',
          start: 'top 82%',
          once: true
        }
      });

      gsap.utils.toArray('.ex-row').forEach((row) => {
        gsap.from(row, {
          y: 25,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: row,
            start: 'top 88%',
            once: true
          }
        });

        gsap.from(row.querySelector('.ex-line'), {
          scaleX: 0,
          transformOrigin: 'left',
          duration: 1,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: row,
            start: 'top 88%',
            once: true
          }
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
            <i /> What I work with
          </p>

          <h2 className="wk-heading">
            <Line>Tools for</Line>
            <Line className="is-serif">building better.</Line>
          </h2>

          <p className="ex-intro">
            A practical toolkit for designing, developing and
            delivering digital products.
          </p>
        </div>

        <div className="ex-list">
          {skills.map((skill) => (
            <article className="ex-row" key={skill.number}>
              <span className="ex-line" />

              <span className="ex-number">{skill.number}</span>

              <h3 className="ex-title">{skill.title}</h3>

              <div className="ex-body">
                <p>{skill.description}</p>

                <div className="ex-tags">
                  {skill.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>

              <span className="ex-arrow">
                ↗
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= PAGE ================= */

export default function Work() {
  return (
    <>
      <About />
      <Projects />
      <Expertise />
    </>
  );
}
