import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiX } from 'react-icons/fi';

import heroVideo from '../../images/hero.mp4';
import {
  Arrow,
  fallbackImage,
  navItems,
  prefersReducedMotion,
  socials
} from './shared';
import '../../styles/hero.css';

gsap.registerPlugin(ScrollTrigger);

/* how much scrolling the pinned hero takes (video plays across all of it) */
const SCROLL_LENGTH = '+=400%';

const marqueeWords = [
  'SOFTWARE ENGINEERING',
  'BACKEND SYSTEMS',
  'FULL-STACK DEVELOPMENT',
  'PRODUCT THINKING',
  'DIGITAL EXPERIENCES'
];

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

/* splits text into letters so they can rise one by one */
function Chars({ text }) {
  return text.split('').map((char, i) => (
    <span className="char" key={`${char}-${i}`} aria-hidden="true">
      {char === ' ' ? '\u00A0' : char}
    </span>
  ));
}

/* TOP NAVIGATION */

export function TopBar() {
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

export function BottomNavigation({ active }) {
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

/* HERO (pinned, scroll-scrubbed video) */

export default function Hero() {
  const heroRef = useRef(null);

  useLayoutEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;

    /* intro: letters rise one by one */
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power4.out' } })
        .from('.hero-eyebrow', { y: 20, opacity: 0, duration: 0.7 })
        .from(
          '.hero-title .char',
          { yPercent: 120, rotate: 5, duration: 1.1, stagger: 0.035 },
          '-=0.4'
        )
        .from(
          '.hero-description, .hero-actions',
          { y: 24, opacity: 0, duration: 0.8, stagger: 0.12 },
          '-=0.6'
        )
        .from('.hero-scroll, .hero-location', { opacity: 0, duration: 0.6 }, '-=0.4');
    }, hero);

    /* scroll story */
    const mm = gsap.matchMedia(hero);

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const isMobile = window.innerWidth < 701;
      const video = hero.querySelector('.hero-video');
      const meterFill = hero.querySelector('.hero-meter-fill');
      const meterCount = hero.querySelector('.hero-meter-count');

      /* ---- video scrubbing: scroll sets a target, a ticker eases toward it ---- */
      let target = 0;
      let current = 0;

      video.pause();

      /* prime the decoder (needed on iOS / some browsers) */
      const prime = () => {
        const p = video.play();
        if (p && p.then) p.then(() => video.pause()).catch(() => {});
      };
      if (video.readyState >= 2) prime();
      else video.addEventListener('loadeddata', prime, { once: true });

      const tick = () => {
        if (!video.duration) return;
        current += (target - current) * 0.14;
        if (Math.abs(video.currentTime - current) > 0.02 && !video.seeking) {
          video.currentTime = current;
        }
      };
      gsap.ticker.add(tick);

      gsap.set('.hero-media', { clipPath: 'inset(0% 0% 0% 0% round 0px)' });

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: SCROLL_LENGTH,
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const d = video.duration || 0;
            target = Math.min(self.progress * d, Math.max(d - 0.05, 0));
            meterFill.style.transform = `scaleX(${self.progress})`;
            meterCount.textContent = `${String(Math.round(self.progress * 100)).padStart(2, '0')}%`;
          }
        }
      });

      tl
        /* 1. video shrinks into a rounded card, page turns to paper */
        .to(
          '.hero-media',
          {
            clipPath: isMobile
              ? 'inset(15% 4% 13% 4% round 22px)'
              : 'inset(15% 5% 11% 5% round 32px)',
            ease: 'power2.inOut',
            duration: 0.28
          },
          0
        )
        .to(hero, { backgroundColor: '#f8f8f5', duration: 0.28 }, 0)
        .to('.hero-video', { scale: 1.12, duration: 1 }, 0)

        /* 2. title splits apart and leaves */
        .to('.hero-title-line:nth-child(1)', { xPercent: -32, duration: 0.26 }, 0)
        .to('.hero-title-line:nth-child(2)', { xPercent: 22, duration: 0.26 }, 0)
        .to('.hero-title-line:nth-child(3)', { xPercent: -18, duration: 0.26 }, 0)
        .to('.hero-content', { opacity: 0, y: -80, duration: 0.2 }, 0.04)
        .to('.hero-scroll, .hero-location', { opacity: 0, duration: 0.08 }, 0)

        /* 3. veil + "what I do" statement rise inside the card */
        .to('.hero-veil', { opacity: 1, duration: 0.15 }, 0.2)
        .to('.hero-statement', { opacity: 1, duration: 0.06 }, 0.24)
        .from('.hero-statement-label', { y: 16, opacity: 0, duration: 0.08 }, 0.25)
        .from(
          '.hero-statement-line > span',
          { yPercent: 115, stagger: 0.07, duration: 0.14, ease: 'power3.out' },
          0.27
        )
        .to('.hero-meter', { opacity: 1, duration: 0.08 }, 0.3)

        /* 4. hold while the video keeps playing, then lines exit */
        .to(
          '.hero-statement-line > span',
          { yPercent: -115, stagger: 0.04, duration: 0.1, ease: 'power3.in' },
          0.88
        )
        .to('.hero-statement-label, .hero-meter', { opacity: 0, duration: 0.08 }, 0.9)
        .to({}, { duration: 0.0001 }, 1);

      return () => {
        gsap.ticker.remove(tick);
        video.removeEventListener('loadeddata', prime);
      };
    });

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section className="hero" id="home" ref={heroRef}>
      <div className="hero-media">
        {/* no autoPlay / loop: scroll controls the playhead */}
        <video
          className="hero-video"
          src={heroVideo}
          muted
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

        <h1 className="hero-title" aria-label="Building what's next.">
          <span className="hero-title-line">
            <span className="hero-title-inner">
              <Chars text="BUILDING" />
            </span>
          </span>
          <span className="hero-title-line hero-title-serif">
            <span className="hero-title-inner">
              <Chars text="what's" />
            </span>
          </span>
          <span className="hero-title-line">
            <span className="hero-title-inner">
              <Chars text="NEXT" />
              <span className="char hero-dot" aria-hidden="true">.</span>
            </span>
          </span>
        </h1>

        <div className="hero-bottom">
          <p className="hero-description">
            <span className="hero-hello">I'm Mkay.</span>
            I design and build software systems, full-stack applications and
            digital products that turn complex ideas into useful experiences.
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
          <span className="hero-statement-line">
            <span>Backend depth.</span>
          </span>
          <span className="hero-statement-line">
            <span>Frontend craft.</span>
          </span>
          <span className="hero-statement-line">
            <span>
              One product<b>.</b>
            </span>
          </span>
        </p>
      </div>

      <div className="hero-meter" aria-hidden="true">
        <span>SCROLL TO PLAY</span>
        <span className="hero-meter-track">
          <span className="hero-meter-fill" />
        </span>
        <span className="hero-meter-count">00%</span>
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

export function Marquee() {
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