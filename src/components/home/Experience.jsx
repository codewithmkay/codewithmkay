
import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { Arrow, SectionHeading, socials } from './shared';
import '../../styles/experience.css';

gsap.registerPlugin(ScrollTrigger);

const experience = [
  {
    date: '2025 — PRESENT',
    period: '01',
    title: 'Independent Software Development',
    place: 'Projects · Engineering · Product Development',
    description:
      'Designing and building software products, backend systems and full-stack applications. Exploring system architecture, automation, AI integration and solving practical problems through technology.'
  },
  {
    date: '2025',
    period: '02',
    title: 'Software Engineering',
    place: 'Moringa School',
    description:
      'Completed intensive software engineering training, developing practical experience in application development, programming fundamentals, databases, APIs and modern software workflows.'
  },
  {
    date: '2024',
    period: '03',
    title: 'Freelance Software Developer',
    place: 'Independent · Client Projects',
    description:
      'Developed websites, business applications and digital systems for SMEs. Worked with Django REST APIs, authentication, inventory management, sales workflows and reporting tools.'
  },
  {
    date: '2022 — 2024',
    period: '04',
    title: 'Digital & Technical Foundations',
    place: 'Professional Development',
    description:
      'Built a foundation in computer applications, web design and development while gaining exposure to business operations, marketing and the practical side of delivering digital solutions.'
  }
];

const currentYear = new Date().getFullYear();

function useSectionAnimation(ref, animation) {
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = gsap.context(() => {
      animation();
    }, root);

    return () => ctx.revert();
  }, [ref]);
}

/* ================= EXPERIENCE ================= */

export default function Experience() {
  const rootRef = useRef(null);

  useSectionAnimation(rootRef, () => {
    const section = rootRef.current;

    const heading = section.querySelector('.experience-heading');
    const rows = gsap.utils.toArray(
      section.querySelectorAll('.experience-row')
    );

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: heading,
        start: 'top 82%',
        once: true
      }
    });

    timeline
      .from('.experience-topline', {
        scaleX: 0,
        transformOrigin: 'left',
        duration: 1.1,
        ease: 'power4.inOut'
      })
      .from('.experience-kicker', {
        y: 20,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out'
      }, '-=0.6')
      .from('.experience-heading .section-heading-title', {
        yPercent: 110,
        opacity: 0,
        duration: 1.1,
        stagger: 0.12,
        ease: 'power4.out'
      }, '-=0.35')
      .from('.experience-intro', {
        y: 25,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      }, '-=0.55');

    rows.forEach((row, index) => {
      const line = row.querySelector('.experience-line');
      const date = row.querySelector('.experience-date');
      const content = row.querySelector('.experience-content');
      const number = row.querySelector('.experience-number');
      const marker = row.querySelector('.experience-marker');

      const reveal = gsap.timeline({
        scrollTrigger: {
          trigger: row,
          start: 'top 86%',
          once: true
        }
      });

      reveal
        .fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1,
            ease: 'power4.inOut'
          }
        )
        .from(
          date,
          {
            x: -25,
            opacity: 0,
            duration: 0.7,
            ease: 'power3.out'
          },
          '-=0.55'
        )
        .from(
          content.querySelectorAll('.experience-reveal'),
          {
            y: 30,
            opacity: 0,
            stagger: 0.1,
            duration: 0.8,
            ease: 'power3.out'
          },
          '-=0.45'
        )
        .from(
          number,
          {
            scale: 0.6,
            opacity: 0,
            duration: 0.6,
            ease: 'back.out(1.7)'
          },
          '-=0.6'
        )
        .from(
          marker,
          {
            scale: 0,
            duration: 0.5,
            ease: 'back.out(2)'
          },
          '-=0.6'
        );

      ScrollTrigger.create({
        trigger: row,
        start: 'top 62%',
        end: 'bottom 38%',
        onToggle: (self) => {
          row.classList.toggle('is-active', self.isActive);
        }
      });

      // Slightly offset the visual rhythm of each entry.
      if (index % 2 === 1) {
        gsap.set(content, { y: 0 });
      }
    });

    // Timeline rail fills as the experience section is explored.
    gsap.fromTo(
      '.experience-rail-fill',
      { scaleY: 0 },
      {
        scaleY: 1,
        transformOrigin: 'top',
        ease: 'none',
        scrollTrigger: {
          trigger: '.experience-list',
          start: 'top 65%',
          end: 'bottom 70%',
          scrub: 0.8
        }
      }
    );

    // Closing note.
    gsap.from('.experience-end > *', {
      y: 25,
      opacity: 0,
      stagger: 0.12,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.experience-end',
        start: 'top 88%',
        once: true
      }
    });
  });

  return (
    <section
      className="experience-section"
      id="experience"
      ref={rootRef}
    >
      <div className="section">

        <div className="experience-topline" />

        <div className="experience-header">
          <p className="experience-kicker">
            <span className="experience-kicker-dot" />
            THE JOURNEY SO FAR
            <span className="experience-kicker-index">04 / 06</span>
          </p>

          <div className="experience-heading">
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
              description="A journey shaped by curiosity, hands-on engineering and the desire to build things that make a difference."
            />
          </div>

          <p className="experience-intro">
            Every project adds another layer. Every challenge teaches
            something new.
          </p>
        </div>

        <div className="experience-list-wrap">
          <div className="experience-rail">
            <span className="experience-rail-fill" />
          </div>

          <div className="experience-list">
            {experience.map((item) => (
              <article
                className="experience-row"
                key={item.period}
              >
                <span className="experience-line" />

                <div className="experience-date">
                  <span>{item.date}</span>
                </div>

                <div className="experience-content">
                  <span className="experience-marker" />

                  <h3 className="experience-reveal">
                    {item.title}
                  </h3>

                  <span className="experience-place experience-reveal">
                    {item.place}
                  </span>

                  <p className="experience-reveal">
                    {item.description}
                  </p>
                </div>

                <span className="experience-number">
                  {item.period}
                </span>
              </article>
            ))}
          </div>
        </div>

        <div className="experience-end">
          <span className="experience-end-line" />
          <span className="experience-end-dot" />
          <p>THE JOURNEY CONTINUES</p>
        </div>

      </div>
    </section>
  );
}

/* ================= CONTACT ================= */

export function Contact() {
  const rootRef = useRef(null);

  useSectionAnimation(rootRef, () => {
    const root = rootRef.current;

    const intro = gsap.timeline({
      scrollTrigger: {
        trigger: root,
        start: 'top 72%',
        once: true
      }
    });

    intro
      .from('.contact-top > *', {
        y: 20,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out'
      })
      .from('.contact-title-line > span', {
        yPercent: 115,
        rotate: 3,
        duration: 1.15,
        stagger: 0.13,
        ease: 'power4.out'
      }, '-=0.35')
      .from('.contact-bottom > *', {
        y: 30,
        opacity: 0,
        stagger: 0.15,
        duration: 0.85,
        ease: 'power3.out'
      }, '-=0.5')
      .from('.social-links a', {
        y: 15,
        opacity: 0,
        stagger: 0.07,
        duration: 0.6,
        ease: 'power3.out'
      }, '-=0.35');

    // The accent circle slowly moves with scroll.
    gsap.to('.contact-orb', {
      y: -100,
      rotation: 90,
      ease: 'none',
      scrollTrigger: {
        trigger: root,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.2
      }
    });

    // Outline typography subtly fills as the user reaches the contact section.
    gsap.fromTo(
      '.contact-title-line.is-outline',
      {
        opacity: 0.35,
        x: 45
      },
      {
        opacity: 1,
        x: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '.contact-title',
          start: 'top 90%',
          end: 'center 40%',
          scrub: 0.8
        }
      }
    );

    // CTA interaction.
    const button = root.querySelector('.contact-button');
    const circle = button?.querySelector('.contact-button-circle');

    if (button && circle && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const move = (event) => {
        const rect = button.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;

        gsap.to(button, {
          x: x * 0.12,
          y: y * 0.12,
          duration: 0.35,
          ease: 'power3.out'
        });

        gsap.to(circle, {
          x: x * 0.18,
          y: y * 0.18,
          duration: 0.35,
          ease: 'power3.out'
        });
      };

      const reset = () => {
        gsap.to([button, circle], {
          x: 0,
          y: 0,
          duration: 0.65,
          ease: 'elastic.out(1, 0.4)'
        });
      };

      button.addEventListener('mousemove', move);
      button.addEventListener('mouseleave', reset);

      return () => {
        button.removeEventListener('mousemove', move);
        button.removeEventListener('mouseleave', reset);
      };
    }
  });

  return (
    <section
      className="contact-wrap"
      id="contact"
      ref={rootRef}
    >
      <div className="contact-orb" aria-hidden="true" />

      <div className="section contact-section">

        <div className="contact-top">
          <span className="contact-label">
            <span className="contact-status" />
            OPEN TO OPPORTUNITIES
          </span>

          <span>NAIROBI, KE · {currentYear}</span>
        </div>

        <div className="contact-main">
          <p className="contact-pretitle">
            Have something in mind?
          </p>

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
        </div>

        <div className="contact-bottom">
          <div className="contact-copy">
            <span className="contact-copy-index">01 / LET'S TALK</span>

            <p>
              Whether it's a new opportunity, a challenging project
              or an idea worth exploring, let's start a conversation.
            </p>
          </div>

          <a
            className="contact-button"
            href="mailto:jrkabogo@gmail.com?subject=Let's%20build%20something"
          >
            <span className="contact-button-text">
              START A CONVERSATION
            </span>

            <span className="contact-button-circle">
              <Arrow />
            </span>
          </a>
        </div>

        <div className="social-area">
          <span className="social-heading">FIND ME ELSEWHERE</span>

          <div className="social-links">
            {socials.map(({ label, href, Icon }) => (
              <a
                href={href}
                key={label}
                target={label === 'Email' ? undefined : '_blank'}
                rel={label === 'Email' ? undefined : 'noreferrer'}
              >
                <Icon />
                <span>{label}</span>
                <Arrow />
              </a>
            ))}
          </div>
        </div>

        <div className="contact-decoration" aria-hidden="true">
          <span>MK.</span>
        </div>

      </div>
    </section>
  );
}

/* ================= FOOTER ================= */

export function Footer() {
  const rootRef = useRef(null);

  useSectionAnimation(rootRef, () => {
    const root = rootRef.current;

    gsap.from('.footer-top-line', {
      scaleX: 0,
      transformOrigin: 'left',
      duration: 1.2,
      ease: 'power4.inOut',
      scrollTrigger: {
        trigger: root,
        start: 'top 95%',
        once: true
      }
    });

    gsap.from('.footer-content > *', {
      y: 20,
      opacity: 0,
      stagger: 0.1,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: root,
        start: 'top 90%',
        once: true
      }
    });

    const topLink = root.querySelector('.footer-top-link');

    if (topLink) {
      const handleClick = (event) => {
        const target = document.querySelector('#home');

        if (target) {
          event.preventDefault();

          gsap.to(window, {
            duration: 1.4,
            scrollTo: {
              y: target,
              offsetY: 0
            },
            ease: 'power4.inOut'
          });
        }
      };

      topLink.addEventListener('click', handleClick);

      return () => {
        topLink.removeEventListener('click', handleClick);
      };
    }
  });

  return (
    <footer className="site-footer" ref={rootRef}>
      <div className="site-footer-inner">
        <div className="footer-top-line" />

        <div className="footer-content">
          <a href="#home" className="footer-logo">
            mk<span>.</span>
          </a>

          <div className="footer-meta">
            <span>© {currentYear} MKAY KABOGO</span>
            <span>DESIGNED & BUILT IN NAIROBI, KE</span>
          </div>

          <a href="#home" className="footer-top-link">
            BACK TO TOP
            <span>↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
