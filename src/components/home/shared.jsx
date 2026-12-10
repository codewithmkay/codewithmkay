import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const image = (id, width = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export const fallbackImage = image('photo-1460925895917-afdab827c52f');

export const navItems = [
  { label: 'Home', href: '#home', note: 'Start here' },
  { label: 'Work', href: '#work', note: 'Selected projects' },
  { label: 'About', href: '#about', note: 'How I think' },
  { label: 'Expertise', href: '#expertise', note: 'Tools & craft' },
  { label: 'Experience', href: '#experience', note: 'The journey so far' },
  { label: 'Contact', href: '#contact', note: "Let's talk" }
];

export const socials = [
  { label: 'GitHub', href: 'https://github.com/codewithmkay', Icon: FiGithub },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/codewithmkay', Icon: FiLinkedin },
  { label: 'Email', href: 'mailto:jrkabogo@gmail.com', Icon: FiMail }
];

export function Arrow() {
  return <FiArrowUpRight aria-hidden="true" />;
}

export function SectionHeading({ number, eyebrow, title, description }) {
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