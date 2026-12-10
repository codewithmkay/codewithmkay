import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/* base styles FIRST so section stylesheets can override them */
import '../styles/home.css';

import Hero, { TopBar, Marquee, BottomNavigation } from '../components/home/Hero';
import Work from '../components/home/Work';
import Experience, { Contact, Footer } from '../components/home/Experience';
import { navItems, prefersReducedMotion } from '../components/home/shared';

gsap.registerPlugin(ScrollTrigger);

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

      /* section heading rule draws in */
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
        <Work />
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