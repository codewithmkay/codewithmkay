
import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import '../../styles/footer.css';

const currentYear = new Date().getFullYear();

export default function Footer() {
  const footerRef = useRef(null);

  useLayoutEffect(() => {
    const footer = footerRef.current;

    if (!footer || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('.footer-top-line', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 1.2,
        ease: 'power4.inOut',
        scrollTrigger: {
          trigger: footer,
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
          trigger: footer,
          start: 'top 90%',
          once: true
        }
      });
    }, footer);

    return () => ctx.revert();
  }, []);

  return (
    <footer className="site-footer" ref={footerRef}>
      <div className="site-footer-inner">
        <div className="footer-top-line" />

        <div className="footer-content">
          <a href="#home" className="footer-logo" aria-label="Back to home">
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
